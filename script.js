const $=s=>document.querySelector(s);
const burger=$('.burger'),menu=$('.menu'),overlay=$('.menu-overlay');
const setMenu=open=>{
  const hadFocus=menu.contains(document.activeElement);
  menu.classList.toggle('open',open);
  document.body.classList.toggle('menu-open',open);
  burger.setAttribute('aria-expanded',String(open));
  burger.setAttribute('aria-label',open?'মেনু বন্ধ করুন':'মেনু খুলুন');
  if(open)setTimeout(()=>$('.menu-close').focus(),50);
  else if(hadFocus)burger.focus();
};
burger.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
$('.menu-close').addEventListener('click',()=>setMenu(false));
overlay.addEventListener('click',()=>setMenu(false));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
matchMedia('(min-width:1025px)').addEventListener('change',()=>setMenu(false));

document.querySelectorAll('.faq button').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-expanded',String(b.parentElement.classList.toggle('open')))));

const lb=$('.lightbox'),lbImg=lb.querySelector('img'),lbClose=lb.querySelector('.lightbox-close');
let opener=null;
const closeLightbox=()=>{
  if(!lb.classList.contains('open'))return;
  lb.classList.remove('open');document.body.classList.remove('lightbox-open');opener?.focus();
};
document.querySelectorAll('.gallery figure').forEach(f=>{
  const open=()=>{const img=f.querySelector('img');lbImg.src=img.src;lbImg.alt=img.alt;opener=f;lb.classList.add('open');document.body.classList.add('lightbox-open');lbClose.focus()};
  f.addEventListener('click',open);
  f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
});
lbClose.addEventListener('click',closeLightbox);
lb.addEventListener('click',e=>{if(e.target===lb)closeLightbox()});

document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeLightbox();setMenu(false)}
  if(e.key!=='Tab')return;
  if(lb.classList.contains('open')){e.preventDefault();lbClose.focus();return}
  if(menu.classList.contains('open')){
    const items=[...menu.querySelectorAll('a,button')].filter(el=>el.offsetParent!==null);
    const first=items[0],last=items[items.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});

// বাংলা অঙ্ক, ফাঁকা, হাইফেন ও +88 সহ লেখা নম্বর গ্রহণ করা হয়
const cleanMobile=v=>v.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[\s-]/g,'').replace(/^(\+?88)/,'');
document.querySelectorAll('form[data-wa]').forEach(form=>{
  const mobile=form.querySelector('input[type=tel]');
  const check=el=>{
    el.setCustomValidity('');
    if(el.required&&!el.value.trim())el.setCustomValidity('এই ঘরটি পূরণ করুন।');
    else if(el===mobile&&!/^01[3-9]\d{8}$/.test(cleanMobile(el.value)))el.setCustomValidity('১১ সংখ্যার সঠিক মোবাইল নম্বর লিখুন, যেমন 01712345678');
  };
  const fields=[...form.querySelectorAll('input,textarea')];
  fields.forEach(el=>{el.addEventListener('input',()=>check(el));check(el)});
  form.addEventListener('submit',e=>{
    e.preventDefault();
    let text='ভর্তি জিজ্ঞাসা - IIT\n';
    new FormData(form).forEach((v,k)=>{text+=k+': '+(k===mobile.name?cleanMobile(v):v)+'\n'});
    window.open('https://wa.me/8801845772839?text='+encodeURIComponent(text),'_blank');
  });
});
