import { opening as invitation, stops } from './story.js';

const paths = {
  rickshaw:'<circle cx="5" cy="18" r="3.5"/><circle cx="19" cy="18" r="3.5"/><path d="m5 18 4-9 4 9H5l6-6 7-1 1 7m-1-7-2-4h-2M3 10c0-5 3-7 7-7s6 3 7 6l-3 1-3-1-3 1-3-1-2 1Zm3 0 1 4m6-4-1 4"/>',
  tune:'<path d="M4 7h7m5 0h4M4 17h3m5 0h8"/><circle cx="13" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>',
  expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  map:'<path d="m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3V6Zm6-3v15m8-12v15"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13m0-13C8 8 5 7 5 5c0-3 5-4 7 3Zm0 0c4 0 7-1 7-3 0-3-5-4-7 3Z"/>',
  exit:'<path d="M9 4H4v16h5m5-13 5 5-5 5M8 12h11"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  right:'<path d="M4 12h15m-6-6 6 6-6 6"/>',left:'<path d="M20 12H5m6-6-6 6 6 6"/>',
  up:'<path d="M12 20V5m-6 6 6-6 6 6"/>',down:'<path d="M12 4v15m-6-6 6 6 6-6"/>',
  stop:'<rect x="6" y="6" width="12" height="12" rx="1.5"/>',
  bell:'<path d="M5 16v-2a7 7 0 0 1 14 0v2M3 16h18M9 20h6M12 6V4"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m16 7-2 7-6 3 2-7 6-3Z"/>',
  tea:'<path d="M3 11h12v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Zm12 1h2a3 3 0 0 1 0 6h-2M6 3c-2 3 2 3 0 6m4-7c-2 3 2 3 0 6"/>',
  flower:'<path d="M12 12c-7 2-11-4-5-6 0-6 6-5 6 0 4-6 9-1 5 3 6 3 2 8-3 5-1 5-6 4-6 1m3-3v9m0-1c2-4 4-5 7-5"/>',
  chocolate:'<path d="m3 10 9-8 10 11-9 9Zm9-6 7 8-7 6-7-8m4-4 7 8m-8-1 7-6"/>',
  ice:'<path d="M6 11h12l-6 11-6-11Zm0 0a6 6 0 1 1 12 0"/>',
  candy:'<path d="m13 14-4 8m0-10c-5 0-6-5-3-7 0-4 4-5 7-3 5-1 8 3 6 6 2 4-1 7-5 7-2 0-4-1-5-3Z"/>',
  rain:'<path d="M4 12a4 4 0 0 1 1-8 6 6 0 0 1 11-1 5 5 0 0 1 1 10H5m2 3-1 3m6-3-1 4m6-4-1 3"/>',
  chat:'<path d="M4 4h16v12H9l-5 4V4Z"/>',
  rose:'<path d="M11 15c-5-1-7-6-6-9l4 1 2-4 3 3 4-1c1 5-1 9-6 10m0 0 1 7m0-3c2-4 4-4 6-4-1 3-3 4-6 4M8 7l4 4 3-5m-5 8 4-4 3-1"/><path d="M4 2c-1.5 1.8-1.5 2.7 0 2.7S5.5 3.8 4 2Z" fill="currentColor" stroke="none"/>',
  jasmine:'<path d="M12 16c-4 1-8-1-7-5 0-2 3-3 5-2-4-4-4-7-1-7 3 0 4 4 4 6 2-5 6-7 7-4 1 2-2 5-5 6 5-2 8 0 6 3s-5 2-7 0c4 4 2 7-1 5l-1 4"/>',
  tuberose:'<path d="M8 22 15 4m-4 11c-4 0-5-3-4-5 3 0 4 2 4 5Zm2-4c1-4 3-5 6-5-1 3-2 5-6 5Zm1-5c-2-1-3-4-2-5 2 0 4 3 2 5Z"/>',
  frangipani:'<path d="M12 12c-7-1-7-8-3-9 3-1 4 4 3 9 2-8 8-10 9-6 2 3-4 6-9 6 7 0 11 5 7 8-3 2-6-4-7-8 2 7-2 12-5 9-3-3 1-7 5-9-7 4-13 0-10-3 2-3 7 0 10 3Z"/>',
};
function iceCream(index){
  const colors=['#975d47','#fff0c5','#e7a0ae','#efb856','#d8b1b7','#a2c6b1'];
  return '<svg class="ice-art" aria-hidden="true" viewBox="0 0 30 34"><path d="M7 15h16l-8 17z" fill="#d5a571"/><path d="m9 18 8 8m-3-9 5 5m1-5-9 8m4-8-6 6" fill="none" stroke="#a5764f" stroke-width="1.1"/><path d="M5 14a10 10 0 0 1 20 0c4 3-1 6-4 3-1 3-6 3-8 0-4 4-9 0-8-3z" fill="'+colors[index]+'"/><path d="M9 11c1-4 4-6 7-5" fill="none" stroke="#fff8dd" opacity=".65" stroke-linecap="round" stroke-width="1.4"/></svg>';
}
const stopIcons=['tea','flower','chocolate','ice','candy','tea'];
const flowerIcons=['rose','rose','frangipani','jasmine','tuberose','flower'];
const bn=n=>String(n).replace(/\d/g,x=>'০১২৩৪৫৬৭৮৯'[x]);
const icon=name=>'<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
function node(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
function button(label,fn,cls='opt',drawing,showText=true){
  const b=node('button',cls);b.type='button';b.setAttribute('aria-label',label);b.title=label;
  if(drawing)b.innerHTML=icon(drawing);
  if(showText)b.append(document.createTextNode(label));
  b.addEventListener('click',fn);return b;
}
function next(label,fn){const b=button(label,fn,'next');b.insertAdjacentHTML('beforeend',icon('right'));return b;}
const byId=id=>document.getElementById(id);
export function createUI(actions){
  const panel=byId('story-panel'),tools=byId('tools'),foot=byId('journey-foot'),status=byId('travel-status'),driveTools=byId('drive-tools'),popup=byId('popup');
  const modalContent=byId('modal-content');
  let nextStop=-1,percent=0,toastTimer,progressBar,roseButton,lastHeading='';
  const held=new Map();
  byId('brandmark').innerHTML=icon('rickshaw');byId('dismiss').innerHTML=icon('close');
  byId('dismiss').onclick=()=>popup.close();
  popup.onclick=e=>{if(e.target===popup){const r=popup.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close();}};
  function modal(title,content){
    byId('popup-heading').textContent=title;modalContent.replaceChildren(content);
    if(!popup.open)popup.showModal();
  }
  function openMap(){
    const list=node('ol','map-list');
    stops.forEach((stop,i)=>{
      const li=node('li',i<nextStop?'passed':i===nextStop?'current':'');
      const mark=node('i');mark.innerHTML=icon(stopIcons[i]);li.append(mark,node('span','',stop.name));
      if(i<=nextStop)li.append(node('small','',i===nextStop?'এবার এখানে':'ঘুরে এসেছি'));list.append(li);
    });modal('আজকের পথ',list);
  }
  function route(){
    const chip=button('আজকের পথ',openMap,'route-chip',null,false);
    const lbl=node('span','route-title');lbl.innerHTML=icon('map');lbl.append(node('span','map-label','আজকের পথ'));lbl.insertAdjacentHTML('beforeend',icon('right'));
    const dots=node('span','dotline');dots.setAttribute('aria-hidden','true');
    for(let i=0;i<6;i++)dots.append(node('i',i<=nextStop?'passed':''));
    chip.append(lbl,dots);foot.replaceChildren(chip);
  }
  async function fullscreen(){
    try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else toast('এই ব্রাউজারে পূর্ণপর্দা খোলা যাচ্ছে না।');}
    catch{toast('এই মুহূর্তে পূর্ণপর্দা খোলা যাচ্ছে না।');}
  }
  function toolbar(mode){
    const items=[];
    if(mode!=='opening'&&mode!=='finale')items.push(['উপহারের ঝুলি',actions.inventory,'gift'],['পথের মানচিত্র',openMap,'map']);
    items.push(['শব্দ ও দৃশ্য',actions.settings,'tune'],['পূর্ণপর্দা',fullscreen,'expand']);
    if(mode==='drive'||mode==='dialogue')items.push(['আজকের মতো বিরতি',actions.exit,'exit']);
    tools.replaceChildren(...items.map(([t,fn,ic])=>button(t,fn,'icon-button',ic,false)));
  }
  function switchMode(mode){
    document.body.dataset.mode=mode;toolbar(mode);
    panel.hidden=mode==='drive'||mode==='finale';status.hidden=mode!=='drive';
    foot.hidden=mode==='finale';driveTools.hidden=mode!=='drive';
    panel.replaceChildren();if(!foot.hidden)route();
  }
  function focusStory(){
    panel.scrollTop=0;
    if(document.activeElement!==document.body||lastHeading)panel.focus({preventScroll:true});
    lastHeading=panel.textContent.slice(0,55);
  }
  function startHeader(){
    panel.append(node('span','chapter','বৃষ্টিভেজা সন্ধ্যা'),node('h1','',invitation.title),node('p','open-sub',invitation.subtitle));
  }
  function opening({resume=false,replay=false}={}){
    nextStop=-1;percent=0;switchMode('opening');startHeader();
    if(resume){
      panel.append(node('p','story-text','সন্ধ্যাটা যেখানে রেখে গিয়েছিলে, সেখান থেকেই আবার শুরু করি?'),next('ফিরে চলো',actions.resume));
      focusStory();return;
    }
    const quote=node('blockquote','open-quote');
    if(replay)quote.append(node('p','','আবার এসেছ? তাহলে কি আজও আমার সঙ্গে একটু পথ হারাতে চাও?'));
    for(const p of invitation.message.split('\n\n'))quote.append(node('p','',p));
    const options=node('div','open-choices');
    invitation.question.options.forEach(({text},i)=>{const b=button(text,()=>actions.start(i));if(i===0)b.insertAdjacentHTML('beforeend',icon('right'));options.append(b);});
    panel.append(quote,node('h2','open-ask',invitation.question.text),options);
    if(replay)panel.append(button('আমাদের সন্ধ্যার স্মৃতি',actions.inventory,'sub-button','gift'));focusStory();
  }
  function openingReply(text){
    switchMode('opening');startHeader();
    panel.append(node('p','story-reply',text),node('p','story-text','রিকশা নিয়ে সামনে এগিয়ে চলো। পথে তোমার জন্য কিছু ছোট্ট চমক অপেক্ষা করছে।'),next('রিকশায় উঠি',actions.advance));focusStory();
  }
  function touch(label,key,ic){
    const b=button(label,()=>{},'touch-key',ic,false);
    b.addEventListener('pointerdown',e=>{e.preventDefault();held.set(e.pointerId,key);actions.move(key,true);});
    b.addEventListener('click',e=>{if(e.detail===0){actions.move(key,true);setTimeout(()=>actions.move(key,false),170);}});
    return b;
  }
  function release(e){const key=held.get(e.pointerId);if(key){held.delete(e.pointerId);actions.move(key,false);}}
  addEventListener('pointerup',release);addEventListener('pointercancel',release);
  addEventListener('blur',()=>{for(const key of held.values())actions.move(key,false);held.clear();});
  function drive({next:stopIndex,auto,progress}){
    nextStop=stopIndex;percent=progress;switchMode('drive');
    status.replaceChildren(node('small','','পরের গন্তব্য · '+bn(stopIndex+1)+' / ৬'),node('strong','',stops[stopIndex]?.sign||'শেষ পথ'));
    progressBar=node('progress');progressBar.max=1;progressBar.value=progress;progressBar.setAttribute('aria-label','পথের অগ্রগতি');status.append(progressBar);
    const row=node('div','drive-row');
    const automatic=button(auto?'আপনা পথে চলছে':'আপনা পথে চলো',actions.toggleAuto,'auto-button','compass');
    automatic.setAttribute('aria-pressed',String(auto));automatic.title='স্বয়ংক্রিয় যাত্রা চালু বা বন্ধ করো';
    roseButton=button('ফুলটা দেখি',actions.rose,'hud-pill','rose');roseButton.hidden=true;
    row.append(automatic,button('ঘণ্টা',actions.bell,'hud-pill','bell'),button('কথা বলি',actions.interact,'hud-pill','chat'),roseButton);
    const touchRow=node('div','touch-row');
    [['বাঁয়ে','left','left'],['সামনে','forward','up'],['থামো','stop','stop'],['পেছনে','back','down'],['ডানে','right','right']].forEach(args=>touchRow.append(touch(...args)));
    const guide=node('div','drive-guide');for(const [key,label] of [['↑↓←→','চালাও'],['␣','থামো']]){const span=node('span');span.append(node('kbd','',key),label);guide.append(span);}
    driveTools.replaceChildren(row,touchRow,guide);
  }
  function dialogue({stop,stopIndex,index,total,question,options=[],response,selected,intro,gift,input,flowerChoices,iceChoices}){
    const found=stops.findIndex(s=>s.sign===stop);
    if(Number.isInteger(stopIndex))nextStop=stopIndex;
    else if(found>=0&&!(nextStop===5&&found===0))nextStop=found;
    switchMode('dialogue');
    const header=node('div','story-head'),place=node('span');place.innerHTML=icon(stopIcons[nextStop]||'tea');place.append(stop);
    header.append(place,node('span','',intro?'আগমন':gift?'উপহার':bn(index+1)+' / '+bn(total)));panel.append(header);
    if(intro){
      intro.forEach((line,i)=>panel.append(node('p',i===0?'story-text':'open-quote',line)));
      panel.append(next('আরেকটা কথা বলি?',actions.advance));
    }else if(gift){
      panel.append(node('h2','','সন্ধ্যার উপহার'),node('p','story-text',gift),next('আবার রিকশায় উঠি',actions.advance));
    }else if(response){
      panel.append(node('p','answer-label','তুমি বললে'),node('p','answer-echo',options[selected]));
      if(flowerChoices&&selected===0){const bloom=node('span','white-rose');bloom.innerHTML=icon('rose');panel.append(bloom);}
      const reply=node('p','story-reply',response);const spark=node('span','spark','✧');spark.setAttribute('aria-hidden','true');reply.prepend(spark);panel.append(reply);
      if(input){const field=node('textarea');field.id='childhood-wish';field.maxLength=1000;field.placeholder='ছোট্টবেলার কোনো একটা অপূর্ণ ইচ্ছা...';field.setAttribute('aria-label','ছোট্টবেলার ইচ্ছা, লিখতে চাইলে');panel.append(field);}
      panel.append(next(index+1===total?'উপহারটা দেখি':'আচ্ছা, এবার শোনো…',actions.advance));
    }else{
      panel.append(node('h2','story-question',question));
      const choices=node('div','answer-list');
      options.forEach((label,i)=>{const b=button(label,()=>actions.answer(i),label.includes('এখন বলতে চাই না')?'sub-button':'opt',flowerChoices?flowerIcons[i]:undefined);if(flowerChoices&&flowerIcons[i])b.dataset.flower=String(i);if(iceChoices&&i<6)b.insertAdjacentHTML('afterbegin',iceCream(i));choices.append(b);});panel.append(choices);
    }
    focusStory();
  }
  function toast(text){
    const box=byId('toast');box.textContent=text;box.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('visible'),Math.max(3400,Math.min(9000,text.length*75)));
  }
  return {opening,openingReply,drive,dialogue,toast,modal,closeModal:()=>{if(popup.open)popup.close();},isBlocked:()=>!!document.querySelector('dialog[open]'),
    setRose:visible=>{if(roseButton)roseButton.hidden=!visible;},setProgress:value=>{percent=value;if(progressBar)progressBar.value=percent;},hide:()=>switchMode('finale')};
}
