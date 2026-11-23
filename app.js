'use strict';
let bootRun = 0;
const INTRO_DURATION = 5000;
window.__portfolioReady = true;
const pageRoot = document.documentElement;
const bootTargets = [...document.querySelectorAll('main,.site-header,.site-footer')];
const delay = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));
async function revealProfile(run) {
  if(run!==bootRun)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  pageRoot.classList.add('boot-exiting');
  await delay(reduced?0:700);
  if(run!==bootRun)return;
  pageRoot.classList.remove('booting','boot-exiting');
  pageRoot.classList.add('profile-entering');
  try{sessionStorage.setItem('kasil-intro','seen')}catch{}
  await delay(reduced?0:1100);
  if(run!==bootRun)return;
  pageRoot.classList.remove('profile-entering','intro-locked');
  bootTargets.forEach(element=>element.inert=false);
  requestSceneFrame();
}
async function runIntro(force = false) {
  if (!force && !document.documentElement.classList.contains('booting')) return;
  const run = ++bootRun;
  pageRoot.classList.remove('boot-exiting','profile-entering');
  pageRoot.classList.add('booting','intro-locked');
  bootTargets.forEach(element=>element.inert=true);
  window.scrollTo({top:0,behavior:'instant'});
  const fill=document.getElementById('boot-fill'), percent=document.getElementById('boot-percent'), progress=document.getElementById('boot-progress'), label=document.getElementById('boot-label');
  fill.style.width='0%';percent.textContent='0%';progress.setAttribute('aria-valuenow','0');label.textContent='LOADING';
  const start=performance.now(), portrait=document.getElementById('portrait');
  let assetsReady=false;
  Promise.allSettled([document.fonts.ready,portrait.decode()]).then(()=>{assetsReady=true});
  await new Promise(resolve=>{
    function tick(now){
      if(run!==bootRun){resolve();return}
      const elapsed=now-start;
      const ready=assetsReady||elapsed>=8000;
      const value=Math.min(ready?100:95,Math.floor(elapsed/INTRO_DURATION*100));
      fill.style.width=value+'%';percent.textContent=value+'%';progress.setAttribute('aria-valuenow',String(value));
      if(elapsed>=INTRO_DURATION&&ready){resolve();return}
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
  if(run!==bootRun)return;
  label.textContent='READY';
  await revealProfile(run);
}
const data=window.PORTFOLIO;
const byId=new Map(data.projects.map(project=>[project.id,project]));
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const skillCells=level=>'<span class="skill-cells" aria-hidden="true">'+Array.from({length:5},(_,i)=>'<i class="'+(i<level?'filled':'')+'"></i>').join('')+'</span>';
document.getElementById('skills-grid').innerHTML=data.skills.map(skill=>'<button type="button" class="skill-row" data-skill="'+skill.id+'" aria-haspopup="dialog" aria-label="'+escapeHtml(skill.name)+', 5칸 중 '+skill.level+'칸. 평가 근거 보기"><span class="skill-name">'+escapeHtml(skill.name)+'</span>'+skillCells(skill.level)+'<span class="skill-summary">'+escapeHtml(skill.summary)+'</span></button>').join('');
const imageHtml=(project,css='entry-image')=>project.image?'<img class="'+css+'" src="'+escapeHtml(project.image)+'" alt="'+escapeHtml(project.imageAlt)+'" width="960" height="540" loading="lazy" decoding="async">':'';
const clickHint='<span class="click-bubble" aria-hidden="true"><svg class="mouse-icon" width="18" height="24" viewBox="0 0 18 24" fill="none" shape-rendering="crispEdges"><path d="M5 1h8v2h2v2h2v14h-2v2h-2v2H5v-2H3v-2H1V5h2V3h2Z" stroke="currentColor" stroke-width="2"/><path d="M5 4h3v7H3V6h2Z" fill="#79aaff"/><path d="M9 2v9M2 12h14" stroke="currentColor" stroke-width="2"/></svg><span>Click!</span></span>';
const timeline=document.getElementById('timeline');
timeline.innerHTML=data.timeline.map(item=>{
  const project=item.project?byId.get(item.project):null;
  const entry=project||item;
  const title=entry.title, year=entry.year, date=entry.month||entry.date||'';
  const body=project
    ? '<button class="project-button" type="button" data-project="'+entry.id+'" aria-haspopup="dialog" aria-label="'+escapeHtml(title)+' 프로젝트 개요 열기"><span class="entry-kind">'+escapeHtml(entry.type)+(entry.course?' / ELICE':'')+'</span><h3>'+escapeHtml(title)+'</h3><p>'+escapeHtml(entry.intro)+'</p>'+roleLine(project)+clickHint+'</button>'
    : '<span class="entry-kind">'+escapeHtml(entry.kind)+'</span>'+(entry.current?'<span class="now-tag">현재 수강 중</span>':'')+'<h3>'+escapeHtml(title)+'</h3><p>'+escapeHtml(entry.text)+'</p>';
  return '<article id="event-'+entry.id+'" class="timeline-entry"><div class="entry-date'+(item.datePending?' date-pending':'')+'">'+escapeHtml(year)+(date?'<small>'+escapeHtml(date)+'</small>':'')+'</div><div class="entry-dot" aria-hidden="true"></div><div class="entry-box'+(project?' project-box':'')+(entry.course&&!project?' course':'')+'">'+body+'</div></article>';
}).join('');
function roleLine(project) {
  return '<span class="role-line"><b>내 역할</b> '+escapeHtml(project.role)+'</span>';
}
const projectOrder = [...data.featured, ...data.projects.map(p=>p.id).filter(id=>!data.featured.includes(id))];
document.getElementById('project-grid').innerHTML=projectOrder.map(id=>{
  const p=byId.get(id);
  return '<button type="button" class="work-card" data-project="'+p.id+'" aria-haspopup="dialog" aria-label="'+escapeHtml(p.title)+' 프로젝트 개요 열기"><span class="entry-kind">'+escapeHtml(p.type)+'</span><h3>'+escapeHtml(p.title)+'</h3><p>'+escapeHtml(p.intro)+'</p>'+roleLine(p)+clickHint+'</button>';
}).join('');
const dialog=document.getElementById('project-dialog');
const dialogContent=document.getElementById('dialog-content');
let opener=null;
let dialogCloseTimer=0;
function projectResources(id){
  const resources=data.resources?.[id]||[];
  return [['build','플레이·다운로드'],['document','기획·설계 자료']].map(([kind,title])=>{
    const items=resources.filter(item=>item.kind===kind);if(!items.length)return '';
    return '<section class="dialog-section resource-section"><h3>'+title+'</h3><div class="resource-grid">'+items.map(item=>'<a class="resource-card" href="'+escapeHtml(item.url)+'" '+(item.url.startsWith('assets/docs/')?'download':'target="_blank" rel="noopener noreferrer"')+'><span class="resource-format">'+escapeHtml(item.format)+'</span><strong>'+escapeHtml(item.title)+' <span aria-hidden="true">↗</span></strong><p>'+escapeHtml(item.note)+'</p></a>').join('')+'</div></section>';
  }).join('');
}
function openSkills(id,button){
  const skills=id?data.skills.filter(skill=>skill.id===id):data.skills;
  if(!skills.length)return;
  document.getElementById('dialog-caption').textContent='스킬 상세';
  clearTimeout(dialogCloseTimer);dialog.classList.remove('is-closing');if(!dialog.open)opener=button||document.activeElement;
  dialogContent.innerHTML='<p class="dialog-kicker">PLAYER STATUS / SKILLS</p><h2 id="dialog-title" class="dialog-title">'+(id?escapeHtml(skills[0].name):'Skills')+' 활용 수준</h2><p class="dialog-intro">프로젝트와 작업 기록에서 확인되는 활용 경험을 다섯 단계로 정리했습니다.</p><ol class="skill-scale">'+data.skillScale.map((label,i)=>'<li><b>'+String(i+1)+'</b> '+escapeHtml(label)+'</li>').join('')+'</ol>'+skills.map(skill=>'<section class="dialog-section"><h3>'+escapeHtml(skill.name)+' · '+skill.level+'/5</h3>'+skillCells(skill.level)+'<ul>'+skill.evidence.map(item=>'<li>'+escapeHtml(item)+'</li>').join('')+'</ul><p class="skill-next">'+escapeHtml(skill.next)+'</p>'+skillWorks(skill)+(skill.project?'<button class="pixel-button" type="button" data-project="'+skill.project+'">관련 프로젝트 보기 ↗</button>':'')+'</section>').join('');
  if(!dialog.open)dialog.showModal();dialog.scrollTop=0;document.getElementById('dialog-close').focus();
}
function skillWorks(skill){
  if(!skill.works?.length)return '';
  return '<div class="skill-work-grid">'+skill.works.map(work=>'<figure class="skill-work"><img src="'+escapeHtml(work.image)+'" alt="'+escapeHtml(work.alt)+'" width="960" height="540" loading="lazy" decoding="async"><figcaption><span class="entry-kind">CLASS PRACTICE / '+escapeHtml(work.date)+'</span><h4>'+escapeHtml(work.title)+'</h4><p>'+escapeHtml(work.note)+'</p><a href="'+escapeHtml(work.url)+'" target="_blank" rel="noopener noreferrer">수업 게시글 보기 ↗</a></figcaption></figure>').join('')+'</div><p class="skill-source-note">수업 게시글은 네이버 카페 로그인·가입이 필요할 수 있습니다.</p>';
}
function externalLink(url, label, css = '') {
  return `<a class="${css}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;
}

function renderImplementation(implementation) {
  const context = implementation.context ? `<p class="code-context">${escapeHtml(implementation.context)}</p>` : '';
  const cases = implementation.cases.map((example, index) => {
    const steps = example.steps.map(step => {
      const lines = step.start === step.end ? `L${step.start}` : `L${step.start}–${step.end}`;
      const snippet = step.code ? `<pre><code>${escapeHtml(step.code)}</code></pre>` : '';
      return `<li><h4>${escapeHtml(step.title)}</h4>
        <p>${escapeHtml(step.body)}</p>${snippet}
        ${externalLink(step.url, step.file+' · '+lines, 'source-link')}</li>`;
    }).join('');
    return `<details class="code-case" ${index === 0 ? 'open' : ''}>
      <summary>${escapeHtml(example.title)}</summary>
      <ol class="code-flow">${steps}</ol></details>`;
  }).join('');
  return context + cases;
}

function projectViews(implementation) {
  const label = implementation.label || '구현 코드';
  return `<div class="project-views" role="group" aria-label="프로젝트 상세 보기">
    <button type="button" data-view="overview" aria-pressed="true" aria-controls="project-overview">개요 · 내 역할</button>
    <button type="button" data-view="implementation" aria-pressed="false" aria-controls="project-implementation">${escapeHtml(label)}</button>
    ${externalLink(implementation.repository, 'GitHub 저장소', 'repo-link')}</div>`;
}

function openProject(id, button) {
  const p = byId.get(id);
  if (!p) return;
  clearTimeout(dialogCloseTimer);
  dialog.classList.remove('is-closing');
  if (!dialog.open) opener = button || document.activeElement;
  document.getElementById('dialog-caption').textContent='프로젝트 상세';
  const work = data.implementations[id];
  const links = p.links.filter(link => link.url !== work?.repository);
  const notice = p.playNotice ? `<aside class="play-notice"><strong>플레이 안내</strong><p>${escapeHtml(p.playNotice)}</p></aside>` : '';
  const personal = p.myWork ? `<p class="personal-work">${escapeHtml(p.myWork)}</p>` : '';
  dialogContent.innerHTML = `
    <p class="dialog-kicker">${escapeHtml(p.type)}</p>
    <h2 id="dialog-title" class="dialog-title">${escapeHtml(p.title)}</h2>
    <p class="dialog-intro">${escapeHtml(p.intro)}</p>
    ${work ? projectViews(work) : ''}
    <div id="project-overview">
      <section class="dialog-section personal-section"><h3>내가 맡은 일</h3>${personal}
        ${roleLine(p)}<ul>${p.contributions.map(item=>`<li>${escapeHtml(item)}</li>`).join('')}</ul>
        ${p.type === 'TEAM PROJECT' ? `<p class="team-scope"><strong>팀과의 분담</strong> ${escapeHtml(p.boundary)}</p>` : ''}</section>
      ${notice}${imageHtml(p,'dialog-image')}
      <dl class="dialog-meta"><div><dt>기간 / 상태</dt><dd>${escapeHtml(p.date)}</dd></div><div><dt>기술 / 분야</dt><dd>${escapeHtml(p.stack)}</dd></div></dl>
      <section class="dialog-section"><h3>기획 의도</h3><p>${escapeHtml(p.goal)}</p></section>
      <section class="dialog-section"><h3>결과와 현재 상태</h3><p>${escapeHtml(p.result)}</p>
        ${p.type === 'TEAM PROJECT' ? '' : `<p>${escapeHtml(p.boundary)}</p>`}</section>
      <div class="dialog-links">${links.map(link=>externalLink(link.url,link.label,'pixel-button')).join('')}</div>
      ${projectResources(id)}
    </div>
    ${work ? `<section id="project-implementation" aria-label="${escapeHtml(work.label || '구현 코드')}" hidden>${renderImplementation(work)}</section>` : ''}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.getElementById('dialog-close').focus();
}

dialogContent.addEventListener('click', event => {
  const choice = event.target.closest('button[data-view]');
  if (!choice) return;
  for (const button of dialogContent.querySelectorAll('button[data-view]')) {
    const selected = button === choice;
    button.setAttribute('aria-pressed', String(selected));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
  }
});
document.addEventListener('click',event=>{const button=event.target.closest('[data-project]');if(button)openProject(button.dataset.project,button)});
document.addEventListener('click',event=>{const button=event.target.closest('[data-skill]');if(button)openSkills(button.dataset.skill,button)});
document.getElementById('skills-guide').addEventListener('click',event=>openSkills(null,event.currentTarget));
function closeProject(){
  if(!dialog.open||dialog.classList.contains('is-closing'))return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){dialog.close();return}
  dialog.classList.add('is-closing');
  dialogCloseTimer=setTimeout(()=>dialog.close(),220);
}
document.getElementById('dialog-close').addEventListener('click',closeProject);
dialog.addEventListener('cancel',event=>{event.preventDefault();closeProject()});
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeProject()});
dialog.addEventListener('close',()=>{clearTimeout(dialogCloseTimer);dialog.classList.remove('is-closing');opener?.focus({preventScroll:true});opener=null});
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const profileScene=document.querySelector('.profile-section');
const profileStage=document.getElementById('profile-stage');
const profileMain=document.querySelector('.profile-main');
const morphPortrait=document.getElementById('morph-portrait');
const originalPortrait=document.querySelector('.portrait-wrap');
const walker=document.getElementById('timeline-walker');
const walkerSprite=walker.querySelector('.walker-sprite');
const timelineStops=[...document.querySelectorAll('.entry-dot')];
let walkFrame=0, lastScrollY=scrollY, lastScrollAt=performance.now(), walkPhase=0, walkSpeed=0;
let lastWalkAt=0, walkUntil=0;
let morphFrame=0;
const clamp=value=>Math.max(0,Math.min(1,value));
function jumpPose(phase){
  const p=clamp(phase);
  if(p<.15)return {lift:0,squash:1-.2*Math.sin(Math.PI*p/.15),air:false};
  if(p>.85)return {lift:0,squash:1-.24*Math.sin(Math.PI*(p-.85)/.15),air:false};
  return {lift:Math.sin(Math.PI*(p-.15)/.7),squash:1,air:true};
}
function animateWalk(now){
  walkFrame=0;
  const elapsed=Math.min(50,now-(lastWalkAt||now));lastWalkAt=now;
  const moving=now<walkUntil&&!motionPreference.matches&&!dialog.open&&!pageRoot.classList.contains('intro-locked');
  if(moving){
    walker.classList.toggle('is-running',walkSpeed>650);
    // Advance a continuous phase instead of restarting a CSS animation on every wheel event.
    const direction=walker.classList.contains('walking-up')?-1:1;
    walkPhase+=direction*elapsed*(6+Math.min(walkSpeed,2400)/150)/1000;
    const frame=((Math.floor(walkPhase)%8)+8)%8;
    walkerSprite.style.backgroundPosition=((frame%4)*100/3)+'% '+(frame>=4?100:0)+'%';
    walker.classList.add('is-walking');
    walkFrame=requestAnimationFrame(animateWalk);
  }else{
    walker.classList.remove('is-walking','is-running');
    walkerSprite.style.backgroundPosition=walker.classList.contains('is-jumping')?'100% 0%':'0% 0%';
    lastWalkAt=0;
  }
}
function recordScroll(){
  const now=performance.now(), delta=scrollY-lastScrollY;
  if(Math.abs(delta)>.1){
    const speed=Math.abs(delta)*1000/Math.max(16,now-lastScrollAt);
    walkSpeed=walkSpeed*.35+speed*.65;
    walkUntil=now+150;
    walker.classList.toggle('walking-up',delta<0);
    if(!walkFrame)walkFrame=requestAnimationFrame(animateWalk);
  }
  lastScrollAt=now;lastScrollY=scrollY;requestSceneFrame();
}
function renderScrollScene(){
  morphFrame=0;
  if(motionPreference.matches){profileMain.style.opacity='1';originalPortrait.style.opacity='1';walker.style.opacity='0';return}
  const stage=profileStage.getBoundingClientRect();
  const scene=profileScene.getBoundingClientRect();
  const travel=profileScene.offsetHeight-profileStage.offsetHeight;
  const progress=clamp(-scene.top/Math.max(1,travel));
  const shrink=clamp(progress/.36);
  const eased=shrink*shrink*(3-2*shrink);
  const source=originalPortrait.getBoundingClientRect();
  const small=innerWidth<=650;
  const lineBounds=timeline.getBoundingClientRect();
  const lineX=small?lineBounds.left+8:lineBounds.left+lineBounds.width/2;
  const endWidth=small?92:144,endHeight=small?120:188;
  const destinationX=lineX-stage.left;
  const destinationY=profileStage.clientHeight*(small?.43:.5)-endHeight/2-12;
  const width=source.width+(endWidth-source.width)*eased;
  const height=source.height+(endHeight-source.height)*eased;
  const x=(source.left-stage.left)+(destinationX-endWidth/2-(source.left-stage.left))*eased;
  const y=(source.top-stage.top)+(destinationY-endHeight/2-(source.top-stage.top))*eased;
  morphPortrait.style.width=width+'px';morphPortrait.style.height=height+'px';
  morphPortrait.style.transform='translate3d('+x+'px,'+y+'px,0)';
  const jump=clamp((progress-.56)/.25), hop=jump*jump*(3-2*jump);
  morphPortrait.style.setProperty('--pixel-reveal',String(clamp((progress-.36)/.12)));
  morphPortrait.style.setProperty('--character-exit',String(clamp(jump*7)));
  morphPortrait.style.opacity=String((progress>0?1:0)*(1-clamp((progress-.62)/.17)));
  originalPortrait.style.opacity=progress>0?'0':'1';
  profileMain.style.opacity=String(1-clamp((progress-.02)/.38));
  // Keep the original portrait in the grid as the measurement anchor.
  document.querySelectorAll('.profile-copy>*').forEach(el=>el.style.opacity=String(1-clamp((progress-.02)/.38)));
  document.querySelector('.profile-scroll').style.opacity=String(1-clamp(progress*5));
  profileStage.style.setProperty('--line-scale',String(clamp((progress-.22)/.3)));
  profileStage.style.setProperty('--title-opacity',String(clamp((progress-.52)/.35)));
  profileStage.style.setProperty('--name-opacity',String(clamp((progress-.7)/.25)));
  // First the photo becomes a character portrait; only then does that character leave the frame.
  // Reversing the scroll reverses this same path, including a fast jump to the top.
  const endSize=small?72:104, startSize=width*.8;
  const size=startSize+(endSize-startSize)*hop;
  const startX=stage.left+x+width/2, startY=stage.top+y+height/2+startSize/2;
  const footY=Math.min(innerHeight*(small?.43:.5),lineBounds.bottom);
  let stopHop=0, stopPose={lift:0,squash:1,air:false};
  if(jump===1){
    for(const stop of timelineStops){
      const rect=stop.getBoundingClientRect(), distance=footY-(rect.top+rect.height/2), range=small?64:95;
      if(Math.abs(distance)<range){
        const phase=(distance+range)/(2*range);
        stopPose=jumpPose(walker.classList.contains('walking-up')?1-phase:phase);
        stopHop=stopPose.lift;
        break;
      }
    }
  }
  const walkerX=startX+(lineX-startX)*hop;
  const walkerY=startY+(footY-startY)*hop-Math.sin(Math.PI*jump)*(small?80:125)-stopHop*(small?54:88);
  const baseline=1-.13*hop;
  walker.style.width=size+'px';walker.style.height=size+'px';
  walker.style.transform='translate3d('+(walkerX-size/2)+'px,'+(walkerY-size*baseline)+'px,0)';
  walker.style.opacity=String(clamp(jump*7)*clamp((lineBounds.bottom-65)/120));
  walker.classList.toggle('is-emerging',jump<1);
  walker.classList.toggle('is-jumping',(jump>.15&&jump<.9)||stopPose.air);
  walker.classList.toggle('is-landing',stopPose.squash<.999);
  walkerSprite.style.setProperty('--squash',String(stopPose.squash));
}
function requestSceneFrame(){if(!morphFrame)morphFrame=requestAnimationFrame(renderScrollScene)}
addEventListener('scroll',recordScroll,{passive:true});
addEventListener('resize',requestSceneFrame);
motionPreference.addEventListener('change',()=>{document.querySelectorAll('.profile-copy>*').forEach(el=>el.style.opacity='1');requestSceneFrame()});
document.fonts.ready.then(requestSceneFrame);
document.getElementById('portrait').addEventListener('load',requestSceneFrame);
requestSceneFrame();
if('IntersectionObserver' in window){
  document.documentElement.classList.add('reveal-ready');
  const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('is-visible',entry.isIntersecting)),{rootMargin:'0px 0px -45px 0px',threshold:.08});
  document.querySelectorAll('.timeline-entry').forEach(el=>reveal.observe(el));
}
// Client-rendered timeline must be in place before resolving deep section links.
if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}))}
runIntro();
