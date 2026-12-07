
const rideLines = [
  "আজ শহরের সব রাস্তা যদি একটু দীর্ঘ হতো...",
  "আরও কিছুক্ষণ তোমার পাশে বসে থাকা যেত।",
  "আরও কিছু কথা বলা যেত।",
  "আরও কিছু আবদার শোনা যেত।",
  "কিছু কিছু সন্ধ্যা শেষ না হলেই ভালো হতো।"
];

const letter = [
  "প্রিয়তমা,",
  "তোমাকে দেওয়ার মতো পৃথিবীর সব সুখ হয়তো আমার কাছে নেই। তবে তোমার ছোট ছোট সুখগুলো খুঁজে নেওয়ার ইচ্ছা আছে।",
  "তোমার সঙ্গে আরও কত চা খাওয়া বাকি, কত বিস্কুট নিয়ে দুষ্টুমি করা বাকি, কত ফুল কেনা বাকি, কত বৃষ্টিতে ভেজা বাকি, কত অভিমান ভাঙানো বাকি।",
  "তোমার প্রিয় ফুলটা মনে রাখতে চাই। তোমার পছন্দের আইসক্রিমের স্বাদটা মনে রাখতে চাই। তোমার ছোটবেলার অপূর্ণ ইচ্ছাগুলো একদিন গল্প করতে করতে শুনতে চাই।",
  "আমি চাই, কোনো একদিন তুমি হঠাৎ বলবে, চলো চা খেতে যাই। আর আমি কোনো প্রশ্ন না করেই তোমার সঙ্গে বেরিয়ে পড়ব।",
  "কোনো একদিন আমাদের চুল পেকে যাবে। শহর বদলে যাবে। হয়তো জসিম মামার চায়ের দোকানটাও থাকবে না।",
  "তবুও তোমার সঙ্গে একটু উদ্দেশ্যহীনভাবে রিকশায় ঘুরে বেড়ানোর ইচ্ছেটা যেন থেকে যায়।",
  "তোমার সুন্দর দিনগুলোর অংশ হতে চাই, আবার তোমার খুব সাধারণ দিনগুলোরও।",
  "তোমার আনন্দের গল্প শুনতে চাই। মন খারাপের দিনগুলোতে পাশে বসে থাকতে চাই। তোমার অভিমান বুঝতে শিখতে চাই। আর তোমার সমস্ত ছোট ছোট আবদার যত্ন করে মনে রাখতে চাই।",
  "জীবনটা খুব নিখুঁত হতে হবে না, প্রিয়।",
  "মাঝে মাঝে বৃষ্টি হোক, মাঝে মাঝে রোদ উঠুক। কখনো একটু ঝগড়া হোক, কখনো অনেক আদর।",
  "শুধু দিনশেষে একে অপরের কাছে ফিরে আসার ইচ্ছেটুকু যেন থেকে যায়।",
  "আজ তোমাকে একটা সাদা গোলাপ দিলাম।",
  "আর আমার সমস্ত আগামী সন্ধ্যা থেকে তোমার জন্য একটু করে সময় রেখে দিলাম।",
  "ইতি,",
  "তোমার এক বড্ড বেহায়া প্রেমিক। 🤍"
];

const lastAnswers = [
  "তোমার হাত ধরে, সারাজীবন।",
  "পথ যত দীর্ঘই হোক।",
  "আমাদের গল্পটা আরও একটু চলুক।",
  "আগে আরেক কাপ চা খাওয়াও!",
  "এই প্রশ্নটার উত্তর সময়ের সঙ্গে দেব।"
];

const lastReplies = [
  "সারাজীবনও তোমাকে ভালোবাসার জন্য বড্ড কম সময়।",
  "রাস্তা যত দীর্ঘ হবে, তোমার সঙ্গে তত বেশি গল্প করা যাবে।",
  "তাহলে আমাদের গল্পের পরের অধ্যায়টা এখনো বাকি।",
  "মামা, রিকশাটা একটু ঘুরিয়ে নেন। মহারানীর চা খাওয়া এখনো শেষ হয়নি।",
  "সব সুন্দর গল্পের উত্তর একদিনে জানতে হয় না। আজকের সন্ধ্যাটুকুই আমাদের থাকুক।"
];

// Small vector illustrations are reused on the printed keepsake and the envelope.
const rose = `<g stroke="#405d50" stroke-linecap="round" stroke-linejoin="round"><path d="M47 110Q50 82 64 51" fill="none" stroke-width="3"/><path d="M53 87Q27 86 24 67Q45 65 53 87ZM58 71Q72 48 89 53Q81 70 58 71Z" fill="#6c8470"/><path d="M51 84 29 71m31-3 23-12" fill="none" stroke="#a0ad90"/><g stroke="#a89c84" stroke-width="1.25"><path d="M60 55Q40 51 38 37Q34 28 44 25Q43 13 58 17Q66 7 75 16Q89 12 89 25Q101 31 88 44Q79 56 60 55Z" fill="#ebdfc4"/><path d="M45 25Q55 26 59 33Q59 19 75 16Q83 26 75 34Q84 25 89 25Q94 41 72 47Q55 56 45 40Z" fill="#fff8e7"/><path d="M44 36Q53 37 61 44Q60 35 69 33Q73 25 80 23Q85 37 70 45Q57 51 44 36Z" fill="#e0d2b4"/><path d="M54 22Q65 18 71 27Q62 27 61 35Q53 30 54 22Z" fill="#fffaf1"/><path d="M61 34Q65 22 74 26Q76 37 66 39Z" fill="#e7dabe"/></g><g fill="#fff" fill-opacity=".8" stroke="#b8c5af" stroke-width=".8"><ellipse cx="48" cy="35" rx="1.8" ry="2.8"/><ellipse cx="78" cy="41" rx="1.3" ry="2.2"/><ellipse cx="37" cy="74" rx="2" ry="2.4"/></g></g>`;
const rickshaw = `<g stroke="#263e37" stroke-linejoin="round" stroke-linecap="round"><g fill="none" stroke-width="3"><circle cx="36" cy="81" r="21"/><circle cx="120" cy="81" r="17"/></g><g fill="none" stroke="#788674" stroke-width="1">${[[36,81,21],[120,81,17]].map(([x,y,r])=>Array.from({length:8},(_,i)=>{const a=i*Math.PI/8;return '<path d="M'+(x+Math.cos(a)*r)+' '+(y+Math.sin(a)*r)+'L'+(x-Math.cos(a)*r)+' '+(y-Math.sin(a)*r)+'"/>';}).join('')).join('')}</g><path d="m36 81 22-25 19 26 26-20 17 19-14-37-9 2m-21 34-3-19" fill="none" stroke-width="3"/><path d="M18 53 37 59 52 51 66 59 56 67 28 64Z" fill="#a75043"/><path d="M18 53 12 33Q20 6 43 13Q60 13 69 40L50 40 49 51l-12 8Z" fill="#466b63"/><path d="M13 33Q31 19 53 21M17 44Q33 31 61 32M17 50l17 5 14-8" fill="none" stroke="#e7b54d" stroke-width="3"/><path d="m50 40 19 0-11 5-1 13-8-6Z" fill="#ddba86"/><path d="m68 61 10 1m25-16-6-1" fill="none" stroke-width="4"/><path d="M8 79Q34 50 58 77" stroke="#8a473d" fill="none" stroke-width="3"/></g>`;
const svgSource = (viewBox, body) => '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="'+viewBox+'">'+body+'</svg>';
const flowerArt = svgSource('15 4 88 108', rose);
const rideArt = svgSource('0 0 148 110', rickshaw);

function el(tag, cls, content) {
  const n=document.createElement(tag);
  if(cls)n.className=cls;
  if(content!==undefined)n.textContent=content;
  return n;
}
function art(elm, svg) { elm.innerHTML=svg; return elm; }
function action(label, click, extra='') {
  const b=el('button','fin-btn '+extra,label);
  b.type='button'; b.addEventListener('click',click); return b;
}
function heading(text){ const h=el('h2','fin-title',text); h.tabIndex=-1;return h; }
function copy(text,cls=''){return el('p','fin-copy '+cls,text);}
function iconFor(kind){
  const drawings={
    tea:'<path d="M14 26h33v10q-2 15-16 15T14 36Z" fill="#ad7550"/><path d="M47 30q15-2 7 8l-8 2M8 52h45M23 20q5-5 1-10m9 10q4-4 1-9" fill="none" stroke="#bf9d6e" stroke-width="3"/>',
    biscuit:'<ellipse cx="32" cy="44" rx="28" ry="8" fill="#aaac98"/><g fill="#cc9257" stroke="#81593d"><rect x="13" y="29" rx="4" width="24" height="13" transform="rotate(-12 25 35)"/><rect x="28" y="26" rx="4" width="22" height="14" transform="rotate(12 39 33)"/></g><g fill="#825137"><circle cx="20" cy="36" r="1.1"/><circle cx="24" cy="32" r="1.1"/><circle cx="37" cy="31" r="1.1"/><circle cx="43" cy="34" r="1.1"/></g>',
    chocolate:'<g transform="rotate(16 32 37)"><rect x="16" y="8" width="32" height="44" rx="3" fill="#784a3b"/><path d="M19 23h26m-13-12v18" stroke="#a17154" stroke-width="2"/><path d="m15 30 10 2 8-4 7 4 8-3v27H15Z" fill="#a85256"/><path d="m15 30 10 2 8-4 7 4 8-3" stroke="#d9cbb4" stroke-width="3" fill="none"/></g>',
    ice:'<path d="m19 29 13 29 12-29Z" fill="#c99b62"/><path d="m22 34 15 10m-11-9 13 6m-9 8 8-11" stroke="#ab784b" fill="none"/><path d="M17 29q-2-17 13-19 16-2 18 17 2 8-6 5-5 5-10 0-12 5-15-3Z" fill="#d7afaf"/>',
    candy:'<path d="m30 35 6 22" stroke="#cfac85" stroke-width="3"/><path d="M20 37q-12-6-5-15-4-9 6-12 3-10 12-5 10-4 12 6 10 1 7 12 7 10-8 16-8 8-16 0Z" fill="#dfa9bc"/>',
    mail:'<rect x="7" y="15" width="49" height="35" rx="2" fill="#e8d8b8" stroke="#ae9676"/><path d="m8 16 24 19 23-19M8 49l18-18m29 18L39 31" stroke="#bda588" fill="none"/><circle cx="32" cy="34" r="5" fill="#a34c49"/>'
  };
  if(kind==='flower')return flowerArt;
  return svgSource('0 0 64 64',drawings[kind]||drawings.tea);
}

function imageFromSvg(svg) {
  return new Promise((resolve,reject)=>{
    const im=new Image(); im.onload=()=>resolve(im); im.onerror=reject;
    im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  });
}
// Use full Bengali words for line wrapping. A long user-entered word can wrap by grapheme.
function linesOf(ctx,text,width){
  const words=String(text||'').trim().split(/\s+/);
  let line=''; const result=[];
  const appendLong=(word)=>{
    const segments=typeof Intl.Segmenter==='function' ? [...new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(word)].map(x=>x.segment) : Array.from(word);
    for(const s of segments){
      if(line && ctx.measureText(line+s).width>width){result.push(line);line='';}
      line+=s;
    }
  };
  for(const word of words){
    const next=line?line+' '+word:word;
    if(ctx.measureText(next).width<=width){line=next;continue;}
    if(line)result.push(line);
    line='';
    if(ctx.measureText(word).width>width)appendLong(word);
    else line=word;
  }
  if(line)result.push(line);
  return result;
}

async function memoryCanvas(data){
  await document.fonts.ready;
  const c=document.createElement('canvas'); c.width=900;
  const ctx=c.getContext('2d');
  const bodyFont='29px "Hind Siliguri","Noto Sans Bengali",sans-serif';
  const titleFont='500 48px "Noto Serif Bengali",serif';
  ctx.font=bodyFont;
  const rows=data.rows.map(([k,v])=>[k,linesOf(ctx,v,700)]);
  c.height=462+rows.reduce((s,[,ls])=>s+61+45*ls.length,0);
  const g=ctx.createLinearGradient(0,0,900,c.height);g.addColorStop(0,'#f2e7ca');g.addColorStop(.55,'#faf1dc');g.addColorStop(1,'#e8d7b8');ctx.fillStyle=g;ctx.fillRect(0,0,900,c.height);
  ctx.strokeStyle='#9d8661';ctx.lineWidth=2;ctx.strokeRect(25,25,850,c.height-50);
  ctx.lineWidth=1;ctx.strokeRect(32,32,836,c.height-64);
  ctx.fillStyle='#4e7062';ctx.fillRect(70,76,54,3);ctx.font='23px "Hind Siliguri",sans-serif';ctx.fillText('পথ ফুরিয়ো না',140,86);
  ctx.font=titleFont;ctx.fillStyle='#263f36';ctx.fillText('আমাদের এক বৃষ্টিভেজা সন্ধ্যা',70,172);
  ctx.font='23px "Hind Siliguri",sans-serif';ctx.fillStyle='#705c46';ctx.fillText(data.date,72,221);
  const [flower,ride]=await Promise.all([imageFromSvg(flowerArt),imageFromSvg(rideArt)]);
  ctx.drawImage(flower,734,45,89,111);
  ctx.strokeStyle='#bcaa88';ctx.beginPath();ctx.moveTo(70,255);ctx.lineTo(830,255);ctx.stroke();
  let y=302;
  for(const [key,ls] of rows){
    ctx.font='22px "Hind Siliguri",sans-serif';ctx.fillStyle='#80594b';ctx.fillText(key,74,y);
    y+=43;ctx.font=bodyFont;ctx.fillStyle='#283e35';
    for(const l of ls){ctx.fillText(l,74,y);y+=45;}
    y+=18;
  }
  ctx.drawImage(ride,665,c.height-140,146,108);
  ctx.fillStyle='#415446';ctx.font='26px "Noto Serif Bengali",serif';
  ctx.fillText('তোমাকে নিয়ে আমার কোনো গন্তব্য নেই,',74,c.height-105);ctx.fillText('তোমাকে নিয়েই আমার সমস্ত যাত্রা।',74,c.height-64);
  c.setAttribute('role','img'); c.setAttribute('aria-label',['আমাদের এক বৃষ্টিভেজা সন্ধ্যা',data.date,...data.rows.flat()].join('। '));
  return c;
}
export function createFinale({getState,save,onEnding=()=>{},onReplay=()=>{},onQuiet=()=>{},onExit=()=>{},onSound=()=>{}}){
  let root,modal,returnFocus,rideTimer,openTimer,opening=false;
  const f=()=>getState().finale||(getState().finale={});
  const commit=()=>save();
  const note=(text,time=0)=>{
    const p=copy(text,'fin-note');p.setAttribute('role','status');
    if(time)p.style.setProperty('--reveal-delay',time+'ms');
    return p;
  };
  function stopTimers(){clearTimeout(rideTimer);clearTimeout(openTimer);opening=false;}
  function go(step){
    stopTimers(); f().step=step; commit(); paint();
  }
  function closeAlbum(){
    if(!modal)return;
    modal.close(); modal.remove();modal=null;
    if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
  }
  function dismiss(){
    stopTimers();closeAlbum();root?.remove();root=null;
    document.body.classList.remove('finale-active','finale-quiet');onQuiet(false);
  }
  function start(){
    if(!f().step)f().step='ride';
    if(!root){
      root=el('section','fin-layer');
      root.setAttribute('aria-label','সন্ধ্যার শেষ অধ্যায়');
      document.body.append(root);
    }
    document.body.classList.add('finale-active');paint();
  }
  function panel(cls=''){const p=el('article','fin-panel '+cls);root.append(p);return p;}
  function next(label,cb,style='primary'){return action(label,cb,style);}
  function paint(){
    stopTimers();if(!root)return;
    root.replaceChildren();const state=f();
    const quiet=state.step!=='ride'&&state.step!=='ending'&&state.step!=='goodbye';
    onQuiet(quiet);document.body.classList.toggle('finale-quiet',quiet);
    root.dataset.step=state.step;
    if(state.step==='ride'){
      const p=panel('fin-ride');const arrived=(state.rideIndex||0)>=rideLines.length;
      const message=heading(arrived?'রিকশাওয়ালা: “মামা, এবার কোথায় যাবেন?”':rideLines[state.rideIndex||0]);
      message.setAttribute('aria-live','polite');p.append(message);
      if(arrived)p.append(copy('ছেলেটা: “মামা, একটু লম্বা রাস্তা দিয়ে চলেন। আজ গন্তব্যে পৌঁছানোর চেয়ে পথে থাকতেই বেশি ভালো লাগছে।”'));
      const proceed=()=>{
        if(arrived){go('envelope');return;}
        state.rideIndex=(state.rideIndex||0)+1;commit();paint();
      };
      const c=next(arrived?'আরও একটু পথ':'আরও একটু এগোই',proceed,'subtle');p.append(c);
      if(!arrived)rideTimer=setTimeout(proceed,4000);
    }else if(state.step==='envelope'){
      const p=panel('fin-envelope-panel');
      const h=heading('সব কথা মুখে বলা যায় না। কিছু কথা চিঠিতে জমা থাকে।');
      const drawing=el('div','fin-envelope-art');drawing.setAttribute('aria-hidden','true');
      drawing.append(el('i','fin-env-back'),el('i','fin-env-letter'),el('i','fin-env-front'),el('i','fin-env-flap'),el('i','fin-seal'),art(el('i','fin-env-rose'),flowerArt));
      p.append(drawing,h,next('চিঠিটা খুলবে?',()=>{
        if(opening)return;opening=true;onSound('letter');drawing.classList.add('opened');
        openTimer=setTimeout(()=>go('letter'),window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:740);
      }));
    }else if(state.step==='letter'){
      const p=panel('fin-letter');p.append(art(el('div','fin-letter-rose'),flowerArt),heading(letter[0]));
      for(const i of [1,2,4,12,13])p.append(copy(letter[i]));
      const rest=el('details','fin-full-letter');
      rest.append(el('summary','','পুরো চিঠিটা পড়ি'));
      for(const line of letter.slice(1))rest.append(copy(line));
      p.append(copy(letter[letter.length-1]),rest);
      p.append(next('চিঠিটা যত্ন করে রাখলাম',()=>go('question')));
    }else if(state.step==='question'){
      const p=panel('fin-question');p.append(heading('আচ্ছা প্রিয়, আমার সঙ্গে একটা গোটা জীবন পথ চলবে?'));
      const choices=el('div','fin-choices');
      lastAnswers.forEach((text,i)=>choices.append(action(text,()=>{
        state.answer=i;onSound('answer');go('reply');
      })));
      p.append(choices);
    }else if(state.step==='reply'){
      panel('fin-question').append(heading(lastReplies[state.answer]||lastReplies[4]),next('এবার আমার পালা',()=>go('wish')));
    }else if(state.step==='wish'){
      const p=panel('fin-wish');p.append(heading('এতক্ষণ শুধু আমার আবদার শুনলে। এবার তোমার একটা আবদার শুনতে চাই।'));
      const field=el('textarea','fin-input');field.id='fin-personal-wish';field.placeholder='তোমার মনের ছোট্ট আবদারটা এখানে লিখো...';field.maxLength=600;field.value=state.wish||'';
      const label=el('label','fin-field-label','তোমার আবদার');label.htmlFor=field.id;
      field.addEventListener('input',()=>{state.wish=field.value;commit();});
      p.append(label,field,copy('এই কথাটা শুধু এই যন্ত্রেই থাকবে।','fin-small'),
        next('তোমার জন্য রেখে দিলাম।',()=>{state.wish=field.value.trim();go(state.wish?'wishSaved':'ending');}),
        action('এটা আপাতত গোপন থাক।',()=>{state.wish='';go('ending');},'subtle'),
        action('আমাদের সন্ধ্যার স্মৃতি সেভ করো।',()=>openAlbum(true),'subtle'));
    }else if(state.step==='wishSaved'){
      panel('fin-question').append(heading('তোমার এই আবদারটা যত্ন করে রেখে দিলাম। কিছু ইচ্ছা শুধু শোনার জন্য নয়, মনে রাখার জন্যও হয়।'),next('শেষটুকু দেখি',()=>go('ending')));
    }else if(state.step==='ending'){
      if(!getState().completed)onEnding();
      const p=panel('fin-ending');
      p.append(copy('কিছু কিছু যাত্রার কোনো গন্তব্য না থাকাই ভালো। বিশেষ করে যখন পাশে বসে থাকা মানুষটাই তোমার সমস্ত গন্তব্য।'),heading('পথ ফুরিয়ো না।'),copy('তোমাকে নিয়ে আমার কোনো গন্তব্য নেই,\nতোমাকে নিয়েই আমার সমস্ত যাত্রা।'),
        next('আমাদের সন্ধ্যার স্মৃতি।',()=>openAlbum()),
        action('আবার তোমার সঙ্গে হারিয়ে যেতে চাই।',()=>{dismiss();onReplay();},'subtle'),
        action('আজকের মতো বিদায়।',()=>go('goodbye'),'subtle'));
    }else if(state.step==='goodbye'){
      const p=panel('fin-ending');
      p.append(heading('আজকের সন্ধ্যাটা এখানেই রেখে দিলাম।'),copy('পরের বৃষ্টিতে আবার দেখা হবে, প্রিয়। 🤍'),action('ফিরে যাই',()=>{dismiss();onExit();},'subtle'),action('আমাদের সন্ধ্যার স্মৃতি।',()=>openAlbum(),'subtle'));
    }else{go('ride');return;}
    if(state.step!=='ride'||!(state.rideIndex>0))root.querySelector('h2')?.focus({preventScroll:true});
  }
  function facts(){
    const s=getState(),a=s.answers||{},all=Object.entries(a);
    const find=(key)=>{const val=a[key]?.text;return val && !val.includes('বলতে চাই না') ? val : '';};
    return {
      s,a,all,flower:find('flower-choice'),ice:find('ice-choice'),favorite:find('favorite-memory')
    };
  }
  function dateLabel(iso){let dt=new Date(iso||Date.now());if(isNaN(dt))dt=new Date();return new Intl.DateTimeFormat('bn-BD',{day:'numeric',month:'long',year:'numeric'}).format(dt);}
  function collected(){
    const {s,flower,ice}=facts();const n=s.stopIndex||0;const fs=s.finale||{};
    const earned=(index,...names)=>n>=index || names.some(name=>(s.gifts||[]).includes(name));
    let items=[
      [earned(1,'প্রথম চা'),'tea','প্রথম চা'],[earned(1,'বিস্কুটের প্লেট'),'biscuit','বিস্কুটের প্লেট'],
      [earned(2,'তোমার পছন্দের ফুল'),'flower',flower||'তোমার পছন্দের ফুল'],[earned(3,'চকলেট','ফিতেয় বাঁধা চকলেট'),'chocolate','চকলেট'],
      [earned(4,'তোমার পছন্দের আইসক্রিম'),'ice',ice?'আইসক্রিম · '+ice:'তোমার পছন্দের আইসক্রিম'],
      [earned(5,'গোলাপি হাওয়াই মিঠাই'),'candy','গোলাপি হাওয়াই মিঠাই'],[earned(6,'শেষ কাপ চা'),'tea','শেষ কাপ চা'],
      [s.hiddenRose,'flower','পথে পাওয়া সাদা গোলাপ'],
      [fs.step&&fs.step!=='ride','flower','সাদা গোলাপ'],
      [fs.step&&!['ride','envelope'].includes(fs.step),'mail','ভালোবাসার চিঠি']
    ];return items.filter(x=>x[0]);
  }
  function cardData(include){
    const {s,all,flower,ice,favorite}=facts();const rows=[];
    if(flower)rows.push(['তোমার পছন্দের ফুল',flower]);
    if(ice)rows.push(['তোমার পছন্দের আইসক্রিম',ice]);
    if(favorite)rows.push(['সন্ধ্যার প্রিয় মুহূর্ত',favorite]);
    const q=all.filter(([id,v])=>v?.text&&!/^(flower-choice|ice-choice|favorite-memory|childhood-wish)$/i.test(id)&&!v.text.includes('বলতে চাই না'));
    if(q.length)rows.push(['মনে রয়ে গেছে',q[0][1].text]);
    if(Number.isInteger(s.finale?.answer))rows.push(['শেষ প্রশ্নে তোমার উত্তর',lastAnswers[s.finale.answer]]);
    if(include&&s.finale?.wish?.trim())rows.push(['তোমার ছোট্ট আবদার',s.finale.wish.trim()]);
    return {date:dateLabel(s.date),rows};
  }
  function openAlbum(showCard=false){
    if(modal)return;
    returnFocus=document.activeElement;
    modal=el('dialog','fin-modal');modal.setAttribute('aria-labelledby','fin-album-title');
    document.body.append(modal);
    modal.addEventListener('cancel',e=>{e.preventDefault();closeAlbum();});
    modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeAlbum();}});
    let tab=showCard?'card':'items', include=false,currentCanvas=null,version=0;
    function render(){
      const sequence=++version;currentCanvas=null;modal.replaceChildren();
      const top=el('div','fin-modal-top');const h=heading('আমাদের সন্ধ্যার স্মৃতি');h.id='fin-album-title';top.append(h,action('বন্ধ করি',closeAlbum,'subtle'));
      const tabs=el('div','fin-tabs');for(const [key,text] of [['items','উপহারের ঝুলি'],['card','স্মৃতির কার্ড']]){
        const b=action(text,()=>{tab=key;render();},tab===key?'selected':'subtle');b.setAttribute('aria-pressed',String(tab===key));tabs.append(b);
      }
      modal.append(top,tabs);
      if(tab==='items'){
        const gifts=collected(),grid=el('div','fin-gifts');if(!gifts.length)modal.append(note('প্রথম দোকান থেকে আমাদের স্মৃতি জমানো শুরু হবে।'));
        gifts.forEach(([,type,text])=>{const item=el('div','fin-gift');item.append(art(el('div','fin-gift-art'),iconFor(type)),el('span','',text));grid.append(item);});modal.append(grid);return;
      }
      const fs=getState().finale;
      if(fs?.wish?.trim()){
        const label=el('label','fin-consent');const box=document.createElement('input');box.type='checkbox';box.checked=include;box.addEventListener('change',()=>{include=box.checked;render();});label.append(box,document.createTextNode('আমার আবদারটাও কার্ডে রাখো'));modal.append(label);
      }
      const holder=el('div','fin-print-preview');const status=note('কার্ডটা আঁকা হচ্ছে…');holder.append(status);
      const download=next('ছবি হিসেবে নামাও',()=>{
        const canvas=currentCanvas;if(!canvas)return;
        canvas.toBlob((blob)=>{
          if(!blob){status.textContent='ছবি তৈরিতে সমস্যা হয়েছে। আবার চেষ্টা করো।';holder.append(status);return;}
          const url=URL.createObjectURL(blob),link=document.createElement('a');
          link.href=url;link.download='poth-furiyo-na-memory.png';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
        },'image/png');
      });download.disabled=true;modal.append(holder,download);
      memoryCanvas(cardData(include)).then(c=>{
        if(!modal||sequence!==version)return;holder.replaceChildren(c);currentCanvas=c;download.disabled=false;
      }).catch(()=>{if(sequence===version)status.textContent='ছবিটা তৈরি হয়নি। অন্য ট্যাবে গিয়ে আবার চেষ্টা করো।';});
    }
    render();modal.showModal();modal.querySelector('button')?.focus({preventScroll:true});
  }
  return {start,openAlbum,closeAlbum,dismiss};
}
