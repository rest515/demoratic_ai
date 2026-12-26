(function(){
const LANG=['en','ja'].includes(document.documentElement.lang)?document.documentElement.lang:'ko';
const T={
 ko:{
  mark:{ai4d:'민주주의를 위한 AI'},
  branch:{'민주적 AI':'민주적 AI','디지털 민주주의':'디지털 민주주의','디지털 공공재':'디지털 공공재','생태·평화':'생태·평화'},
  verdict:{'민주적 AI':'민주적 AI','공익 기술':'공익 기술','인접 범주':'인접 범주','경계선':'경계선','반례':'반례','기반 사례':'기반 사례'},
  stage:{'제안':'제안','시범':'시범','운영':'운영','종료':'종료','사고':'사고'},
  axis:{'서':'섬','일부':'일부','빔':'빔','·':'미기재'},
  combo:{data_coop:'데이터 협동조합',data_commons:'데이터 커먼즈',platform_coop:'플랫폼 협동조합',community_sovereignty:'공동체 데이터 주권',sse_own_ai:'사회적경제 조직의 자체 AI',creator_licensing:'창작자 집단 라이선싱',civictech_infra:'시빅테크 공동 인프라(후보)',labor_governance:'노동·알고리즘 거버넌스',oversight_register:'알고리즘 감독·등록부',corporate_ethics:'기업 AI 윤리 거버넌스',participatory:'참여적 AI',open_weights:'오픈소스·오픈웨이트 모델',public_free_service:'공공 무상 AI 서비스',multistakeholder_fund:'다중이해관계자 공익 AI 기금'},
  crit:{own:'함께 갖기',open:'함께 열기',gov:'함께 정하기',dev:'함께 만들기',share:'함께 나누기',use:'함께 누리기'},
  critSub:{own:'소유·공유',open:'개방 인프라',gov:'결정·통제·안전',dev:'주체의 실재',share:'사전분배·재분배',use:'실질 도달'},
  layer:{earth:'① 지구·자원',infra:'② 기반시설·컴퓨트',data:'③ 데이터',dev:'④ 알고리즘·모델 개발',labor:'⑤ 노동',service:'⑥ 서비스',user:'⑦ 모델과 사용자',gov:'⑧ 거버넌스'},
  ui:{toolAx:'도구의 세 축',all:'전체',search:'사례 이름으로 찾기',crit:'여섯 틀',critHint:'해당 축이 서거나 일부 선 사례를 보여 드립니다',strict:'온전히 선 축만',verdict:'판정 유형',branch:'갈래',domain:'영역',stage:'단계',combo:'결합 유형',country:'나라',reset:'모두 지우기',count:n=>`<b>${n}</b>건`,more:'더 보기',unrev:'검토 전',filters:'필터 열기',none:'조건에 맞는 사례가 없습니다.',legend:['섬','일부','빔','미기재'],layerLbl:'여덟 층',layerHint:'1차 자동 분류입니다. 사례마다 검토하며 고쳐 갑니다',close:'닫기',source:'출처 보기',note:'판정 메모',nodesc:'이 사례의 설명은 아직 준비 중입니다. 판정과 세 축의 상태는 위에서 보실 수 있습니다.',open:'설명 보기',baseAx:'세 축 판정 밖'},
  countries:null
 },
 en:{
  mark:{ai4d:'AI for democracy'},
  branch:{'민주적 AI':'Democratic AI','디지털 민주주의':'Digital democracy','디지털 공공재':'Digital commons','생태·평화':'Ecology & peace'},
  verdict:{'민주적 AI':'Democratic AI','공익 기술':'Public-interest tech','인접 범주':'Adjacent','경계선':'Borderline','반례':'Counterexample','기반 사례':'Groundwork'},
  stage:{'제안':'Proposed','시범':'Pilot','운영':'Operating','종료':'Ended','사고':'Incident'},
  axis:{'서':'yes','일부':'partly','빔':'no','·':'n/a'},
  combo:{data_coop:'Data cooperative',data_commons:'Data commons',platform_coop:'Platform cooperative',community_sovereignty:'Community data sovereignty',sse_own_ai:'SSE organization’s own AI',creator_licensing:'Creators’ collective licensing',civictech_infra:'Shared civic tech infrastructure (candidate)',labor_governance:'Labor & algorithmic governance',oversight_register:'Algorithmic oversight & registers',corporate_ethics:'Corporate AI ethics governance',participatory:'Participatory AI',open_weights:'Open-source / open-weight models',public_free_service:'Free public AI services',multistakeholder_fund:'Multistakeholder public-interest AI funds'},
  crit:{own:'Ownership',open:'Openness',gov:'Governance',dev:'Development',share:'Profits',use:'Use'},
  critSub:{own:'co-ownership',open:'open infrastructure',gov:'binding decisions & safety',dev:'real actors & capacity',share:'predistribution & redistribution',use:'real reach'},
  layer:{earth:'1 Earth and resources',infra:'2 Infrastructure and compute',data:'3 Data',dev:'4 Algorithm and model development',labor:'5 Labor',service:'6 Services',user:'7 Models and users',gov:'8 Governance'},
  ui:{toolAx:'Tool’s three axes',all:'All',search:'Search cases by name',crit:'Six frames',critHint:'Shows cases where the related axis stands fully or partly',strict:'Fully standing axes only',verdict:'Verdict type',branch:'Branch',domain:'Domain',stage:'Stage',combo:'Combination type',country:'Country',reset:'Clear all',count:n=>`<b>${n}</b> cases`,more:'Show more',unrev:'not yet reviewed',filters:'Show filters',none:'No cases match these filters.',legend:['yes','partly','no','n/a'],layerLbl:'Eight layers',layerHint:'A first automatic sorting, to be corrected case by case',close:'Close',source:'View source',note:'Verdict note',nodesc:'A description of this case is still being prepared. Its verdict and the state of the three axes are shown above.',open:'Show description',baseAx:'Outside the three-axis verdict'},
  domain:{'정책·입법':'Policy & legislation','노동·고용':'Labor & employment','농업·식량':'Agriculture & food','행정·공공 서비스':'Public administration','과학·연구':'Science & research','미디어·콘텐츠':'Media & content','의료·건강':'Health','사법·치안':'Justice & policing','평화·국방·안전':'Peace, defense & safety','교육':'Education','AI 인프라·모델':'AI infrastructure & models','주거·도시':'Housing & cities','소비·플랫폼':'Consumers & platforms','데이터센터·반도체·자원':'Data centers, chips & resources','금융·투자':'Finance & investment','돌봄':'Care','환경·기후':'Environment & climate','에너지':'Energy'},
  countries:{'EU':'EU','NATO':'NATO','UN':'UN','국제':'International','그리스':'Greece','네덜란드':'Netherlands','뉴질랜드':'New Zealand','대만':'Taiwan','독일':'Germany','멕시코':'Mexico','미국':'United States','미상':'Unknown','바베이도스':'Barbados','벨기에':'Belgium','세르비아':'Serbia','스웨덴':'Sweden','스위스':'Switzerland','스페인':'Spain','싱가포르':'Singapore','아랍에미리트':'UAE','아르헨티나':'Argentina','남아프리카공화국':'South Africa','아일랜드':'Ireland','아프리카':'Africa','에스토니아':'Estonia','영국':'United Kingdom','오스트리아':'Austria','유럽':'Europe','유럽평의회':'Council of Europe','이탈리아':'Italy','인도':'India','일본':'Japan','중국':'China','캐나다':'Canada','태국':'Thailand','폴란드':'Poland','프랑스':'France','핀란드':'Finland','필리핀':'Philippines','한국':'South Korea','호주':'Australia'}
 },
 ja:{
  mark:{ai4d:'民主主義のためのAI'},
  branch:{'민주적 AI':'民主的AI','디지털 민주주의':'デジタル民主主義','디지털 공공재':'デジタル公共財','생태·평화':'生態・平和'},
  verdict:{'민주적 AI':'民主的AI','공익 기술':'公益テクノロジー','인접 범주':'隣接カテゴリー','경계선':'境界線','반례':'反例','기반 사례':'基盤事例'},
  stage:{'제안':'提案','시범':'試行','운영':'運用中','종료':'終了','사고':'事故'},
  axis:{'서':'立つ','일부':'一部','빔':'空白','·':'未記載'},
  combo:{data_coop:'データ協同組合',data_commons:'データ・コモンズ',platform_coop:'プラットフォーム協同組合',community_sovereignty:'コミュニティのデータ主権',sse_own_ai:'社会的経済組織の独自AI',creator_licensing:'クリエイターの集団ライセンス',civictech_infra:'シビックテック共同インフラ（候補）',labor_governance:'労働・アルゴリズムのガバナンス',oversight_register:'アルゴリズム監督・登録簿',corporate_ethics:'企業のAI倫理ガバナンス',participatory:'参加型AI',open_weights:'オープンソース・オープンウェイトモデル',public_free_service:'公共の無償AIサービス',multistakeholder_fund:'マルチステークホルダー公益AI基金'},
  crit:{own:'ともに持つ',open:'ともに開く',gov:'ともに決める',dev:'ともにつくる',share:'ともに分ける',use:'ともに享受する'},
  critSub:{own:'所有・共有',open:'開かれたインフラ',gov:'決定・統制・安全',dev:'主体の実在',share:'事前分配・再分配',use:'実質的な到達'},
  layer:{earth:'① 地球・資源',infra:'② 基盤施設・コンピュート',data:'③ データ',dev:'④ アルゴリズム・モデル開発',labor:'⑤ 労働',service:'⑥ サービス',user:'⑦ モデルと利用者',gov:'⑧ ガバナンス'},
  ui:{toolAx:'道具の三軸',all:'すべて',search:'事例名で検索',crit:'六つの枠組み',critHint:'該当する軸が立つ、または一部立つ事例を表示します',strict:'完全に立つ軸のみ',verdict:'判定類型',branch:'系統',domain:'分野',stage:'段階',combo:'結合類型',country:'国・地域',reset:'すべてクリア',count:n=>`<b>${n}</b>件`,more:'もっと見る',unrev:'レビュー前',filters:'フィルターを開く',none:'条件に合う事例はありません。',legend:['立つ','一部','空白','未記載'],layerLbl:'八つの層',layerHint:'一次の自動分類です。事例ごとに見直していきます',close:'閉じる',source:'出典を見る',note:'判定メモ',nodesc:'この事例の説明は準備中です。判定と三つの軸の状態は上でご覧いただけます。',open:'説明を見る',baseAx:'三つの軸の判定外'},
  domain:{'정책·입법':'政策・立法','노동·고용':'労働・雇用','농업·식량':'農業・食料','행정·공공 서비스':'行政・公共サービス','과학·연구':'科学・研究','미디어·콘텐츠':'メディア・コンテンツ','의료·건강':'医療・健康','사법·치안':'司法・治安','평화·국방·안전':'平和・国防・安全','교육':'教育','AI 인프라·모델':'AIインフラ・モデル','주거·도시':'住まい・都市','소비·플랫폼':'消費・プラットフォーム','데이터센터·반도체·자원':'データセンター・半導体・資源','금융·투자':'金融・投資','돌봄':'ケア','환경·기후':'環境・気候','에너지':'エネルギー'},
  countries:{'EU':'EU','NATO':'NATO','UN':'国連','국제':'国際','그리스':'ギリシャ','네덜란드':'オランダ','뉴질랜드':'ニュージーランド','대만':'台湾','독일':'ドイツ','멕시코':'メキシコ','미국':'アメリカ','미상':'不明','바베이도스':'バルバドス','벨기에':'ベルギー','세르비아':'セルビア','스웨덴':'スウェーデン','스위스':'スイス','스페인':'スペイン','싱가포르':'シンガポール','아랍에미리트':'アラブ首長国連邦','아르헨티나':'アルゼンチン','남아프리카공화국':'南アフリカ','아일랜드':'アイルランド','아프리카':'アフリカ','에스토니아':'エストニア','영국':'イギリス','오스트리아':'オーストリア','유럽':'ヨーロッパ','유럽평의회':'欧州評議会','이탈리아':'イタリア','인도':'インド','일본':'日本','중국':'中国','캐나다':'カナダ','태국':'タイ','폴란드':'ポーランド','프랑스':'フランス','핀란드':'フィンランド','필리핀':'フィリピン','한국':'韓国','호주':'オーストラリア'}
 }
}[LANG];
const CRIT_AXIS={own:'of',open:'of',gov:'by',dev:'by',share:'for',use:'for'};
const ORDER={
 branch:['민주적 AI','디지털 민주주의','디지털 공공재','생태·평화'],
 verdict:['민주적 AI','공익 기술','인접 범주','경계선','반례','기반 사례'],
 stage:['제안','시범','운영','종료','사고'],
 crit:['own','open','gov','dev','share','use']
};
const splitC=c=>c.replace(/ 등$/,'').split(/[·/,]/).map(s=>s.trim().replace(/ 등$/,'')).filter(Boolean);
const cName=c=>T.countries?(T.countries[c]||c):c;
const dName=d=>T.domain?(T.domain[d]||d):d;
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));

const root=document.getElementById('directory');
if(!root)return;
const st={q:'',crit:new Set(),strict:false,verdict:new Set(),branch:new Set(),domain:new Set(),stage:new Set(),combo:new Set(),layer:new Set(),mark:new Set(),country:'',shown:40};
let DATA=[];

function chipGroup(key,values,labelFn,counts){
  return values.map(v=>`<button class="chip" data-k="${key}" data-v="${esc(v)}" aria-pressed="${st[key].has(v)}">${esc(labelFn(v))}${counts?`<small>${counts[v]||0}</small>`:''}</button>`).join('');
}
function countBy(fn){const c={};DATA.forEach(r=>[].concat(fn(r)).forEach(v=>c[v]=(c[v]||0)+1));return c}

function buildPanel(){
  const domains=Object.entries(countBy(r=>r.domain)).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  const LAYERS=['earth','infra','data','dev','labor','service','user','gov'];
  const combos=Object.keys(T.combo).filter(k=>DATA.some(r=>r.combo.includes(k)));
  const ctry=Object.entries(countBy(r=>splitC(r.country))).sort((a,b)=>b[1]-a[1]);
  const p=root.querySelector('.fpanel');
  p.innerHTML=`
   <div class="fgroup"><span class="lbl">${T.ui.crit}</span><p class="hint">${T.ui.critHint}</p>
     <div class="chips">${ORDER.crit.map(k=>`<button class="chip" data-k="crit" data-v="${k}" aria-pressed="false">${T.crit[k]}<small>${T.critSub[k]}</small></button>`).join('')}</div>
     <label class="hint" style="display:flex;gap:6px;align-items:center;margin-top:8px"><input type="checkbox" id="strict"> ${T.ui.strict}</label></div>
   <div class="fgroup"><span class="lbl">${T.ui.layerLbl}</span><p class="hint">${T.ui.layerHint}</p><div class="chips">${chipGroup('layer',LAYERS,v=>T.layer[v],countBy(r=>r.layer||[]))}</div></div>
   <div class="fgroup"><span class="lbl">${T.ui.verdict}</span><div class="chips">${chipGroup('verdict',ORDER.verdict,v=>T.verdict[v],countBy(r=>r.verdict))}</div></div>
   <div class="fgroup"><span class="lbl">${T.ui.combo}</span><div class="chips">${chipGroup('combo',combos,v=>T.combo[v],countBy(r=>r.combo))}</div></div>
   <div class="fgroup"><span class="lbl">${T.ui.branch}</span><div class="chips">${chipGroup('branch',ORDER.branch,v=>T.branch[v],countBy(r=>r.branch))}${chipGroup('mark',['ai4d'],v=>T.mark[v],countBy(r=>r.mark||[]))}</div></div>
   <div class="fgroup"><span class="lbl">${T.ui.domain}</span><div class="chips">${chipGroup('domain',domains,dName,countBy(r=>r.domain))}</div></div>
   <div class="fgroup"><span class="lbl">${T.ui.stage}</span><div class="chips">${chipGroup('stage',ORDER.stage,v=>T.stage[v],countBy(r=>r.stage))}</div></div>
   <div class="fgroup"><span class="lbl">${T.ui.country}</span><select id="country"><option value="">${T.ui.all}</option>${ctry.map(([c,n])=>`<option value="${esc(c)}">${esc(cName(c))} (${n})</option>`).join('')}</select></div>
   <button class="reset" id="reset">${T.ui.reset}</button>`;
  p.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;const k=b.dataset.k,v=b.dataset.v;st[k].has(v)?st[k].delete(v):st[k].add(v);b.setAttribute('aria-pressed',st[k].has(v));st.shown=40;render()});
  p.querySelector('#strict').addEventListener('change',e=>{st.strict=e.target.checked;st.shown=40;render()});
  p.querySelector('#country').addEventListener('change',e=>{st.country=e.target.value;st.shown=40;render()});
  p.querySelector('#reset').addEventListener('click',()=>{['crit','verdict','branch','domain','stage','combo','layer','mark'].forEach(k=>st[k].clear());st.country='';st.q='';st.strict=false;
    root.querySelector('.search').value='';p.querySelector('#country').value='';p.querySelector('#strict').checked=false;
    p.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed','false'));st.shown=40;render()});
}
function match(r){
  if(st.q){const q=st.q.toLowerCase();if(!(r.ko.toLowerCase().includes(q)||r.en.toLowerCase().includes(q)||r.country.includes(st.q)||cName(r.country).toLowerCase().includes(q)))return false}
  for(const c of st.crit){if(r.verdict==='기반 사례')return false;const v=r[CRIT_AXIS[c]];if(st.strict?v!=='서':!(v==='서'||v==='일부'))return false}
  if(st.verdict.size&&!st.verdict.has(r.verdict))return false;
  if(st.branch.size&&!st.branch.has(r.branch))return false;
  if(st.domain.size&&!st.domain.has(r.domain))return false;
  if(st.stage.size&&!st.stage.has(r.stage))return false;
  if(st.combo.size&&!r.combo.some(c=>st.combo.has(c)))return false;
  if(st.layer.size&&!(r.layer||[]).some(l=>st.layer.has(l)))return false;
  if(st.mark.size&&!(r.mark||[]).some(m=>st.mark.has(m)))return false;
  if(st.country&&!splitC(r.country).includes(st.country))return false;
  return true;
}
const axCls={'서':'s','일부':'p','빔':'e','·':'n'};
const AXE={'서':'●','일부':'◐','빔':'○','·':'–'};
function item(r){
  const name=LANG==='ko'?r.ko:r.en;
  const vcls=r.verdict==='민주적 AI'?' v-dai':(r.verdict==='반례'?' v-counter':(r.verdict==='기반 사례'?' v-base':''));
  const meta=[splitC(r.country).map(cName).join(' · '),dName(r.domain),T.branch[r.branch],T.stage[r.stage]].concat(r.combo.map(c=>T.combo[c])).concat((r.mark||[]).map(m=>T.mark[m])).concat((r.layer||[]).map(l=>T.layer[l]));
  const ax=['of','by','for'].map(a=>`<span class="ax ${axCls[r[a]]}" title="${a}: ${T.axis[r[a]]}" aria-label="${a} ${T.axis[r[a]]}">${a}<i aria-hidden="true">${AXE[r[a]]}</i></span>`).join('');
  const axb=r.verdict==='기반 사례'?`<span class="axbase">${T.ui.baseAx}</span>`:((r.mark||[]).includes('ai4d')?`<span class="axlbl">${T.ui.toolAx}</span>`:'')+ax;
  return `<article class="item" data-id="${r.id}" role="button" tabindex="0" aria-label="${esc(name)} — ${T.ui.open}"><h5><span class="vb${vcls}">${T.verdict[r.verdict]}</span>${esc(name)}${r.reviewed?'':`<span class="unrev">${T.ui.unrev}</span>`}</h5>
   <div class="meta">${meta.map(m=>`<span>${esc(m)}</span>`).join('')}</div><div class="axes">${axb}</div></article>`;
}
function txt(r,k){const v=r[k];if(!v)return '';return typeof v==='string'?v:(v[LANG]||v.en||v.ko||'')}
let dlg=null,lastFocus=null;
function openCase(id){
  const r=DATA.find(x=>String(x.id)===String(id));if(!r)return;
  if(!dlg){dlg=document.createElement('dialog');dlg.className='case-modal';document.body.appendChild(dlg);
    dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.mclose'))dlg.close()});
    dlg.addEventListener('close',()=>{if(lastFocus)lastFocus.focus()});}
  const name=LANG==='ko'?r.ko:r.en;
  const meta=[splitC(r.country).map(cName).join(' · '),dName(r.domain),T.branch[r.branch],T.stage[r.stage]].concat(r.combo.map(c=>T.combo[c])).concat((r.mark||[]).map(m=>T.mark[m])).concat((r.layer||[]).map(l=>T.layer[l])).filter(Boolean);
  const ax=['of','by','for'].map(a=>`<span class="ax ${axCls[r[a]]}" title="${a}: ${T.axis[r[a]]}" aria-label="${a} ${T.axis[r[a]]}">${a}<i aria-hidden="true">${AXE[r[a]]}</i></span>`).join('');
  const axm=r.verdict==='기반 사례'?`<span class="axbase">${T.ui.baseAx}</span>`:((r.mark||[]).includes('ai4d')?`<span class="axlbl">${T.ui.toolAx}</span>`:'')+ax;
  const d=txt(r,'desc'),n=LANG==='ko'?txt(r,'note'):'';
  const src=r.source&&/^https?:\/\//.test(r.source)?`<p class="msrc"><a href="${esc(r.source)}" target="_blank" rel="noopener">${T.ui.source} ↗</a></p>`:'';
  dlg.setAttribute('aria-labelledby','mtitle');
  dlg.innerHTML=`<div class="mbox"><button class="mclose" type="button" aria-label="${T.ui.close}">×</button>
   <p class="mv"><span class="vb">${T.verdict[r.verdict]}</span>${r.reviewed?'':`<span class="unrev">${T.ui.unrev}</span>`}</p>
   <h4 id="mtitle">${esc(name)}</h4>
   <div class="meta">${meta.map(m=>`<span>${esc(m)}</span>`).join('')}</div>
   <div class="axes">${axm}</div>
   <p class="mdesc">${d?esc(d):`<span class="mute">${T.ui.nodesc}</span>`}</p>
   ${n?`<p class="mnote"><b>${T.ui.note}</b> ${esc(n)}</p>`:''}${src}</div>`;
  lastFocus=document.activeElement;dlg.showModal();dlg.querySelector('.mclose').focus();
}
root.querySelector('.list').addEventListener('click',e=>{const a=e.target.closest('.item[data-id]');if(a)openCase(a.dataset.id)});
root.querySelector('.list').addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const a=e.target.closest('.item[data-id]');if(a){e.preventDefault();openCase(a.dataset.id)}});
function render(){
  const res=DATA.filter(match);
  root.querySelector('.count').innerHTML=T.ui.count(res.length);
  const list=root.querySelector('.list');
  list.innerHTML=res.length?res.slice(0,st.shown).map(item).join(''):`<p class="note">${T.ui.none}</p>`;
  const more=root.querySelector('.more');
  more.style.display=res.length>st.shown?'inline-block':'none';
}
// case names outside the directory (e.g. the eight-layer table): data-case="id" opens the modal
document.addEventListener('click',e=>{const b=e.target.closest('[data-case]');if(b)openCase(b.dataset.case)});
// external triggers: buttons with data-filter="combo:platform_coop" or "verdict:민주적 AI"
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-filter]');if(!b)return;
  const [k,v]=b.dataset.filter.split(':');
  ['crit','verdict','branch','domain','stage','combo','layer','mark'].forEach(x=>st[x].clear());
  st[k].add(v);st.shown=40;
  root.querySelectorAll('.fpanel .chip').forEach(c=>c.setAttribute('aria-pressed',st[c.dataset.k].has(c.dataset.v)));
  render();root.querySelector('.fpanel').scrollTop=0;window.scrollTo({top:document.getElementById('cases').offsetTop-64,behavior:'smooth'});
});
root.querySelector('.search').addEventListener('input',e=>{st.q=e.target.value.trim();st.shown=40;render()});
root.querySelector('.more').addEventListener('click',()=>{st.shown+=60;render()});
root.querySelector('.ftoggle').addEventListener('click',()=>root.querySelector('.fpanel').classList.toggle('open'));
root.querySelector('.legend').innerHTML=['서','일부','빔','·'].map((c,i)=>`<span><b class="g">${AXE[c]}</b> ${T.ui.legend[i]}</span>`).join('');
const base=document.documentElement.dataset.base||'';
fetch(base+'data/cases.json').then(r=>r.json()).then(d=>{
  DATA=d.sort((a,b)=>ORDER.verdict.indexOf(a.verdict)-ORDER.verdict.indexOf(b.verdict)||(a.reviewed===b.reviewed?0:a.reviewed?-1:1));
  document.querySelectorAll('[data-stat]').forEach(el=>{const k=el.dataset.stat;el.textContent=k==='total'?DATA.length:k==='dai'?DATA.filter(r=>r.verdict==='민주적 AI').length:k==='countries'?new Set(DATA.flatMap(r=>splitC(r.country)).filter(c=>!['국제','미상','EU','UN','NATO','유럽','아프리카','유럽평의회'].includes(c))).size:new Set(DATA.map(r=>r.domain)).size});
  buildPanel();render();
  // deep link: #case-<id> opens that case's modal (used by Digital Democracy 100)
  const openHash=()=>{const m=location.hash.match(/^#case-(\d+)$/);if(m){document.getElementById('cases').scrollIntoView();openCase(m[1])}};
  openHash();window.addEventListener('hashchange',openHash);
});
})();

// Mobile: label each cell with its column head so rows can stack as cards
document.querySelectorAll('.scroll-x table').forEach(tb=>{const hs=[...tb.querySelectorAll('thead th')].map(th=>th.textContent.trim());
  tb.querySelectorAll('tbody tr').forEach(tr=>[...tr.children].forEach((c,i)=>{if(i>0&&hs[i])c.setAttribute('data-label',hs[i])}));tb.classList.add('stackable')});
