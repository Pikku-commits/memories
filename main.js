import { createUI } from './ui.js';
import { createWorld } from './world.js';
import { createAudio } from './audio.js';
import { opening, stops } from './story.js';
import { createFinale } from './finale.js';

const marks = [30,125,220,320,420,630];
const SAVE = 'poth-furiyo-na.v1';
const PREF = 'poth-furiyo-na.settings.v1';
const defaults = {music:true, rain:true, ambience:true, effects:true, muted:false, volume:.65, quality:'medium', reduced:matchMedia('(prefers-reduced-motion: reduce)').matches};
function read(key, fallback) {
  try {return JSON.parse(localStorage.getItem(key)) ?? fallback;} catch {return fallback;}
}
function write(key, data) {
  try {localStorage.setItem(key,JSON.stringify(data));} catch { /* Session remains playable in private browsing. */ }
}
function fresh() {
  return {edition:2,date:new Date().toISOString(),phase:'new',distance:0,lane:0,stopIndex:0,questionIndex:0,auto:true,answers:{},gifts:[],finale:{},completed:false};
}
let state=read(SAVE,fresh());
// Older saves used an index into the longer list of questions.
if(state.edition!==2){
  if(state.phase==='dialogue' && state.questionIndex>=0){
    const stop=stops[state.stopIndex];
    const pending=stop.questions.findIndex(q=>!state.answers[q.id]);
    // Continue through advance() so a fully answered stop still grants its gift.
    state.questionIndex=pending===-1 && !state.gifts.includes(stop.gift.name) && !(stop.id==='tea' && state.gifts.includes('প্রথম চা')) ? stop.questions.length-1 : pending===-1 ? stop.questions.length : pending;
  }
  state.edition=2;write(SAVE,state);
}
let prefs={...defaults,...read(PREF,{})};
let screen='welcome', speed=0, focus=0, quiet=false, bells=0, waitSince=0, roseVisible=false;
const keys=new Set();
const save=()=>write(SAVE,state);
const audio=createAudio();
audio.set(prefs);
const ui=createUI({start,resume,advance,answer,move,bell,interact,toggleAuto,settings,inventory:()=>finale.openAlbum(),exit:exitPrompt,rose:findRose});
const world=createWorld(document.querySelector('#world'));
const finale=createFinale({getState:()=>state,save,onEnding(){state.completed=true;save();},onReplay(){state=fresh();save();welcome();},onQuiet(v){quiet=v;},onExit:()=>{audio.pause();welcome();},onSound:name=>audio.play(({paper:'letter',choice:'answer'})[name]||name)});

function welcome(){
  keys.clear(); speed=0; quiet=false; roseVisible=false; bells=0; screen='welcome';
  ui.opening({resume:state.phase!=='new'&&!state.completed,replay:state.completed});
}
function start(index){
  audio.unlock();
  state=fresh(); state.phase='opening';
  state.answers.opening={...opening.question.options[index],index}; save();
  screen='opening'; ui.openingReply(state.answers.opening.reply);
}
function resume(){
  audio.unlock();
  screen=state.phase;
  if(screen==='opening') ui.openingReply(state.answers.opening.reply);
  else if(screen==='dialogue') showDialogue();
  else if(screen==='finale') showFinale();
  else drive();
}
function drive(){
  screen=state.phase='drive'; save();
  ui.drive({next:state.stopIndex,auto:state.auto,gifts:state.gifts,progress:state.distance/630}); ui.setRose(roseVisible); waitSince=0;
}
function atStop(){
  state.distance=marks[state.stopIndex]; state.questionIndex=-1;
  speed=0;keys.clear();screen=state.phase='dialogue';save();showDialogue();
}
function showDialogue(){
  const stop=stops[state.stopIndex], i=state.questionIndex, q=stop.questions[i], pick=q&&state.answers[q.id];
  const model={stopIndex:state.stopIndex,stop:stop.sign,index:Math.max(0,i),total:stop.questions.length,options:[]};
  if(i<0) model.intro=[stop.narrative,...stop.quotes].filter(Boolean);
  else if(!q) model.gift=[stop.gift.name,stop.gift.message].filter(Boolean).join(' · ');
  else Object.assign(model,{question:q.text,options:q.options.map(o=>o.text),response:pick?.reply,selected:pick?.index,input:q.id==='childhood-wish'&&!!pick,iceChoices:q.id==='ice-choice',flowerChoices:q.id==='flower-choice'});
  ui.dialogue(model);
  const field=document.querySelector('#childhood-wish');
  if(field){field.value=state.childhoodWish||'';field.oninput=()=>{state.childhoodWish=field.value.slice(0,1000);save();};}
}
function answer(index){
  if(screen!=='dialogue')return;
  const q=stops[state.stopIndex].questions[state.questionIndex], opt=q?.options[index];
  if(!opt||state.answers[q.id])return;
  let reply=opt.reply;
  if(q.id==='favorite-memory'&&index!==q.options.length-1){
    const chosen=state.answers[['tea-3','flower-choice','chocolate-4','ice-choice','candy-4','opening','tea-2'][index]];
    if(chosen && !chosen.text.includes('বলতে চাই না'))reply+=' তোমার কথাটা মনে আছে—“'+chosen.text+'”';
  }
  state.answers[q.id]={text:opt.text,reply,index};
  save();audio.play(q.id==='flower-choice'&&index===0?'rose':'answer');showDialogue();
}
function advance(){
  if(screen==='opening')return drive();
  if(screen!=='dialogue')return;
  const stop=stops[state.stopIndex], q=stop.questions[state.questionIndex];
  if(q&&!state.answers[q.id])return;
  if(state.questionIndex>=stop.questions.length){
    const transition=stop.transition; state.stopIndex++; state.questionIndex=-1;
    if(state.stopIndex===6){screen=state.phase='finale';save();showFinale();}
    else {drive();if(transition)ui.toast(transition);}
    return;
  }
  state.questionIndex++;
  if(state.questionIndex===stop.questions.length){
    const gift=state.stopIndex===0?['প্রথম চা','বিস্কুটের প্লেট']:[stop.gift.name];
    for(const item of gift) if(!state.gifts.includes(item))state.gifts.push(item);
    audio.play('gift');
  }
  save();showDialogue();
}
function showFinale(){screen='finale';ui.hide();finale.start();}
function move(key,down){
  if(!down){keys.delete(key);return;}
  if(screen!=='drive'||ui.isBlocked())return;
  if(key==='stop'){speed=0;keys.clear();if(state.auto){state.auto=false;drive();}return;}
  if(key==='forward'||key==='back'){if(state.auto){state.auto=false;drive();}}
  keys.add(key);
}
function toggleAuto(){if(screen==='drive'){state.auto=!state.auto;drive();}}
function bell(){world.bell?.();audio.unlock();audio.play('bell');if(++bells%4===0)ui.toast('এতবার ঘণ্টা বাজাচ্ছ কেন, মহারানী? আমি তো তোমার পাশেই আছি।');}
function interact(){
  if(screen!=='drive'||ui.isBlocked())return;
  if(roseVisible)return findRose();
  if(marks[state.stopIndex]-state.distance<=5)atStop();
  else ui.toast('আলো জ্বলা দোকানটার কাছে চলো।');
}
function findRose(){
  if(!roseVisible)return;
  state.hiddenRose=true;roseVisible=false;ui.setRose(false);audio.play('rose');
  state.gifts.push('পথে পাওয়া সাদা গোলাপ');save();
  ui.toast('সব ফুল দোকানে পাওয়া যায় না। কিছু ফুল হঠাৎ পথের মাঝেও অপেক্ষা করে।');
}
function elem(tag,txt){const el=document.createElement(tag);if(txt)el.textContent=txt;return el;}
function settings(){
  const form=elem('div');form.className='prefs';
  for(const [key,label] of Object.entries({music:'পেছনের সুর · ভেজা দুটো কাক',rain:'বৃষ্টির শব্দ',ambience:'পরিবেশের শব্দ',effects:'ঘণ্টা ও উপহারের শব্দ',muted:'নিঃশব্দ',reduced:'কম নড়াচড়া'})){
    const row=elem('label',label),control=elem('input');control.type='checkbox';control.checked=prefs[key];row.append(control);form.append(row);
    control.onchange=()=>{prefs[key]=control.checked;applyPrefs();};
  }
  const row=elem('label','শব্দের মাত্রা'),volume=elem('input');volume.type='range';volume.min=0;volume.max=1;volume.step=.05;volume.value=prefs.volume;row.append(volume);form.append(row);
  volume.oninput=()=>{prefs.volume=+volume.value;applyPrefs();};
  const quality=elem('select');
  for(const [id,title] of Object.entries({low:'হালকা',medium:'মাঝারি',high:'উচ্চ'})){const o=elem('option',title);o.value=id;quality.append(o);}
  quality.value=prefs.quality;quality.onchange=()=>{prefs.quality=quality.value;applyPrefs();};
  const detail=elem('label','দৃশ্যের মান');detail.append(quality);form.append(detail);
  ui.modal('সন্ধ্যার আয়োজন',form);
}
function applyPrefs(){audio.set(prefs);audio.unlock();write(PREF,prefs);document.body.classList.toggle('reduced-motion',prefs.reduced);}
function exitPrompt(){
  const wrap=elem('div'), p=elem('p','সন্ধ্যাটা এত তাড়াতাড়ি শেষ করে দেবে? তোমার জন্য আরও কয়েকটা ছোট্ট চমক অপেক্ষা করছে।');
  const stay=elem('button','আচ্ছা, আরেকটু থাকি।'),leave=elem('button','পরে আবার আসব।');
  stay.onclick=()=>ui.closeModal();leave.onclick=()=>{save();ui.closeModal();audio.pause();welcome();};wrap.append(p,stay,leave);ui.modal('আর একটু থাকো?',wrap);
}
const bindings={KeyW:'forward',ArrowUp:'forward',KeyS:'back',ArrowDown:'back',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'stop'};
addEventListener('keydown',e=>{
  if(screen!=='drive'||ui.isBlocked()||e.target.closest('input,select,textarea')||(e.code==='Space'&&e.target.closest('button')))return;
  if(bindings[e.code]){e.preventDefault();move(bindings[e.code],true);}
  else if(!e.repeat&&e.code==='KeyB')bell();else if(!e.repeat&&e.code==='KeyE')interact();
});
addEventListener('keyup',e=>move(bindings[e.code],false));addEventListener('blur',()=>keys.clear());addEventListener('pagehide',save);
let previous=0, lastSave=0, lastAudio=0,elapsed=0;
function frame(ms){
  const dt=Math.min(.08,(ms-previous)/1000||0);previous=ms;elapsed+=dt;
  if(screen==='drive'&&!ui.isBlocked()){
    const target=marks[state.stopIndex],left=target-state.distance;
    const direction=state.auto||keys.has('forward')?1:keys.has('back')?-1:0;
    const passingRose=state.auto&&!state.hiddenRose&&state.distance>=172&&state.distance<=200;
    const cruise=passingRose?4:18;
    const desired=direction*(direction>0?Math.min(cruise,Math.max(2.2,left*1.6)):6);
    speed+=(desired-speed)*Math.min(1,dt*4);
    state.lane=Math.max(-1.25,Math.min(1.25,state.lane+((keys.has('right')?1:0)-(keys.has('left')?1:0))*dt*2.1));
    state.distance=Math.max(0,Math.min(target,state.distance+speed*dt));
    if(target-state.distance<.12)atStop();
    else{
      ui.setProgress(state.distance/630);
      const visible=state.distance>=175&&state.distance<=198&&!state.hiddenRose;
      if(visible!==roseVisible){roseVisible=visible;ui.setRose(visible);}
      if(Math.abs(speed)<.1){waitSince+=dt;if(waitSince>23){waitSince=-24;ui.toast('তাড়া নেই তো? আরও একটু বৃষ্টি দেখি?');}}else waitSince=0;
      if(ms-lastSave>1000){save();lastSave=ms;}
    }
  }else if(screen==='finale'&&(!quiet||state.completed)){speed=4;state.distance+=dt*speed;}
  else speed=0;
  focus+=((screen==='dialogue'?1:0)-focus)*Math.min(1,dt*3);
  const intro=screen==='welcome'||screen==='opening';
  world.render({quiet,distance:intro?0:state.distance,lane:intro?0:state.lane,speed,focus,opening:intro,quality:prefs.quality,reduced:prefs.reduced,time:elapsed,finale:screen==='finale',departing:screen==='finale'&&state.completed});
  if(ms-lastAudio>180){audio.update({speed,stop:screen==='dialogue'?stops[state.stopIndex].id:null,night:Math.min(1,state.distance/630),quiet:screen==='finale'&&quiet});lastAudio=ms;}
  requestAnimationFrame(frame);
}
document.body.classList.toggle('reduced-motion',prefs.reduced);
welcome();requestAnimationFrame(frame);
