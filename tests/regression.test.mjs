import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {SharedMarket} from '../worker/worker.mjs';

const page=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const module=page.split('<script type="module">')[1].split('</script>')[0].replace(/^\s*import .*;\s*$/gm,'');
function frontend(){
  const elements=new Map();const storage=new Map();
  const element=id=>{if(!elements.has(id))elements.set(id,{id,dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false;}},setAttribute(){},style:{},previousElementSibling:{},value:'',innerHTML:'',textContent:''});return elements.get(id);};
  const ctx=vm.createContext({console,Date,Intl,URL,URLSearchParams,crypto,TextEncoder,setTimeout,clearTimeout,setInterval,clearInterval,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},document:{getElementById:element,querySelector:element,querySelectorAll:()=>[],addEventListener(){},hidden:false},addEventListener(){},JUNIOR_CONFIG:{sharedApiBase:''}});ctx.window=ctx;vm.runInContext(module,ctx);return {ctx,run:c=>vm.runInContext(c,ctx),elements};
}
test('frontend: exact US catalogue, 42 distinct illustrated avatars, date repair',()=>{
  const {run}=frontend();assert.equal(run('US_CATALOG.length'),12);assert.equal(run('US_CATALOG.some(s=>s.ticker==="NVDA")&&US_CATALOG.some(s=>s.ticker==="TSLA")'),true);assert.equal(run('new Set(GIANT_AVATARS.map(avatarMarkup)).size'),42);
  const old=Date.now()-8*86400000;assert.equal(run(`computeRoundCalendar(repairRound({createdAt:${old},totalDays:30})).currentDay`),9);
  assert.equal(run(`repairRound({updatedAt:${old}}).roundStartDate`),old);assert.equal(run('getStockPrice("AAPL")'),null);
  assert.equal(run(`sessionData={market:'US'}; useMarket();formatHKD(250)`),'US$250.00');
  assert.equal(run(`sessionData={startingCash:5000};computePlayerMetrics({cash:5500,holdings:{},netContributions:500}).pnl`),0);
  assert.equal(run('computePlayerMetrics({cash:5000,holdings:{AAPL:1}}).incomplete'),true);
  assert.equal(run(`sessionData={market:'HK'};useMarket();renderMarketGrid({holdings:{}});document.getElementById('stock-list-container').innerHTML.includes('NaN')`),false);
});
test('frontend: avatar sprite keeps every existing ID and maps legacy choices',()=>{
  const {run}=frontend();assert.equal(run('GIANT_AVATARS.length'),42);
  assert.equal(run('avatarIndex("junior-41")'),41);assert.equal(run('avatarIndex("🦄")'),31);
  assert.equal(run('avatarName("junior-0")'),'Panda adventurer');
  assert.equal(run('currentLang="zh";avatarName("junior-0")'),'熊貓探險家');
  assert.match(page,/background-image: url\("\.\/avatars\.webp"\)/);
  assert.ok(fs.statSync(new URL('../avatars.webp',import.meta.url)).size>10000);
});
test('frontend: company-name news search filters irrelevant results and caches headlines',async()=>{
  const {run}=frontend();const result=await run(`(async()=>{
    const requests=[];fetchWithTimeout=async u=>{requests.push(decodeURIComponent(u));return {news:[{title:'Unrelated artist story',relatedTickers:['OTHER']},{title:'Tencent announces new game',publisher:'Example News',link:'https://example.com/news',relatedTickers:['0700.HK'],providerPublishTime:1796376316}]};};
    currentLang='en';const stock={ticker:'0700.HK',nameEn:'Tencent',nameZh:'騰訊控股'};const first=await fetchRealHeadlinesForStock(stock);const second=await fetchRealHeadlinesForStock(stock);return {requests,first,second};
  })()`);assert.equal(result.requests.length,1);assert.match(result.requests[0],/q= Tencent|q=Tencent/);assert.equal(result.first.length,1);assert.equal(result.first[0].title,'Tencent announces new game');assert.equal(result.second[0].url,'https://example.com/news');
});
function mockWorker(env={}){const db=new Map();const storage={async get(k){return structuredClone(db.get(k));},async put(k,v){db.set(k,structuredClone(v));}};return new SharedMarket({storage},env);}
const req=(market,manual=true)=>new Request(`https://worker.test/api/quotes?market=${market}&manual=${manual?'1':'0'}`);
test('worker: disabled US data does not request provider',async()=>{const r=await mockWorker({TWELVE_API_KEY:'test'}).fetch(req('US'));assert.equal(r.status,503);assert.equal((await r.json()).configured,false);});
test('worker: Twelve Data 8+4 batching and global reuse',async()=>{
  const oldFetch=globalThis.fetch,oldNow=Date.now;let now=Date.parse('2026-12-04T16:00:05Z');Date.now=()=>now;const calls=[];
  globalThis.fetch=async url=>{const symbols=new URL(url).searchParams.get('symbol').split(',');calls.push(symbols);const values=Object.fromEntries(symbols.map(t=>[t,{close:'100',previous_close:'99',timestamp:Math.floor(now/1000)}]));return new Response(JSON.stringify(symbols.length===1?values[symbols[0]]:values));};
  try{const worker=mockWorker({TWELVE_DISPLAY_ENABLED:'true',TWELVE_API_KEY:'mock'});const first=await (await worker.fetch(req('US'))).json();assert.equal(first.status,'pending');assert.equal(calls.length,1);assert.equal(calls[0].length,8);assert.equal(Object.keys(first.quotes).length,0);
    const concurrent=await Promise.all([worker.fetch(req('US')),worker.fetch(req('US'))]);assert.equal(calls.length,1);assert.equal((await concurrent[0].json()).status,'pending');
    now+=60_000;const second=await (await worker.fetch(req('US',false))).json();assert.equal(second.status,'updated');assert.equal(calls[1].length,4);assert.equal(Object.keys(second.quotes).length,12);assert.equal(second.quotes.NVDA.price,100);
    now+=1000;const cached=await (await worker.fetch(req('US'))).json();assert.equal(cached.status,'cached');assert.equal(calls.length,2);
  }finally{globalThis.fetch=oldFetch;Date.now=oldNow;}
});
test('worker: model gets headlines and cached explanation is reused',async()=>{
  let n=0;const worker=mockWorker({AI:{run:async(_,args)=>{n++;assert.match(args.messages[1].content,/New chip/);return {response:'The headline says a new chip was announced. We do not know how much it will sell.'};}}});
  const news=()=>new Request('https://worker.test/api/explain',{method:'POST',body:JSON.stringify({ticker:'NVDA',lang:'en',headlines:[{title:'New chip announced',source:'Example'}]})});
  const a=await (await worker.fetch(news())).json(),b=await (await worker.fetch(news())).json();assert.match(a.summary,/new chip/);assert.equal(b.cached,true);assert.equal(n,1);
});

test('PWA: Junior Market has its own repo-specific installation identity',()=>{
  const manifest=JSON.parse(fs.readFileSync(new URL('../manifest.webmanifest',import.meta.url),'utf8'));
  assert.equal(manifest.id,'/hk-junior-market/');assert.equal(manifest.start_url,'/hk-junior-market/');assert.equal(manifest.scope,'/hk-junior-market/');
  const start=new URL(manifest.start_url,'https://johntsui-gif.github.io/hk-junior-market/manifest.webmanifest');
  assert.equal(new URL(manifest.id,start.origin).href,start.href);assert.notEqual(new URL(manifest.id,start.origin).pathname,'/');
});
