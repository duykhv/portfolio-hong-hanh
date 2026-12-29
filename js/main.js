const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],TINH=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');

/* ---- hai con bướm: tự bay quanh hoa, chạm vào đâu trong tranh thì bay tới đó ---- */
const dau=$('#dau'),BU=$$('.buom'),DICH=[['.c1',.8,.12],['.d1',.55,.2],['.c2',.8,.12],['.d2',.55,.2],['.c1',.66,.48],['.c2',.66,.48]];let luot=0,giu=0;
const dat=(b,x,y)=>b.style.transform=`translate(${Math.max(40,Math.min(innerWidth-40,x))|0}px,${y|0}px)`;
const toi=(b,k)=>{const[s,fx,fy]=DICH[k%6],r=$(s).getBoundingClientRect(),g=dau.getBoundingClientRect(),x=s.endsWith('2')?1-fx:fx;dat(b,r.left-g.left+r.width*x,r.top-g.top+r.height*fy)};
const bay=()=>{if(Date.now()>giu)toi(BU[0],luot);toi(BU[1],luot+3);luot++};
BU.forEach(b=>b.style.transition='none');bay();dau.offsetWidth;BU.forEach(b=>b.style.transition='');if(!TINH)setInterval(()=>{if(!document.hidden&&scrollY<innerHeight)bay()},4600);
dau.addEventListener('pointerdown',e=>{if(e.target.closest('a'))return;const g=dau.getBoundingClientRect();giu=Date.now()+6000;dat(BU[0],e.clientX-g.left,e.clientY-g.top)});
addEventListener('resize',bay);

/* ---- hoa của từng bài mọc khi cuộn tới ---- */
const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('moc');io.unobserve(e.target)}}),{threshold:.15});$$('.cay').forEach(c=>io.observe(c));

/* ---- bãi cỏ cuối trang: chạm để trồng hoa ---- */
const co=$('#dat');let k=0;co.addEventListener('click',e=>{const r=co.getBoundingClientRect(),ban_phim=!e.detail,x=ban_phim?r.width*(.08+.84*Math.random()):e.clientX-r.left,y=Math.max(ban_phim?r.height*.8:e.clientY-r.top,r.height*.58);
  const s=document.createElement('span'),i=new Image;s.className='moi';s.style.cssText=`left:${x}px;top:${y}px;z-index:${y|0};--h:${90+y/r.height*90|0}px`;i.alt='';i.src=`assets/hoa/${k%4===3?k%6+1:'n'+(k%6+1)}.webp`;s.append(i);co.append(s);k++;const M=$$('.moi',co);if(M.length>40)M[0].remove()});

/* ---- đọc báo cáo ---- */
const BC=[0,[6,'Bài 1. Thao tác với tệp và thư mục',1980],[12,'Bài 2. Tìm kiếm và đánh giá thông tin học thuật',1980],[4,'Bài 3. Viết prompt hiệu quả cho việc học',1980],[7,'Bài 4. Công cụ hợp tác trực tuyến cho dự án nhóm',1980],[4,'Bài 5. Sáng tạo nội dung với AI tạo sinh',1812],[3,'Bài 6. Sử dụng AI có trách nhiệm',1812]];
const doc=$('#doc'),kh=$('.trang',doc),CO=[.6,.8,1,1.25,1.5,2],zb=$$('[data-co]',doc);let m=2,cho=0;
const dem=()=>{cho=0;const g=kh.getBoundingClientRect(),y=g.top+g.height*.4,T=[...kh.children];let n=1;T.forEach((t,i)=>{if(t.getBoundingClientRect().top<=y)n=i+1});$('.thanh b',doc).textContent=kh.scrollTop+kh.clientHeight>=kh.scrollHeight-4?T.length:n};
kh.addEventListener('scroll',()=>{cho||(cho=requestAnimationFrame(dem))},{passive:true});
const phong=c=>{const cu=CO[m];m=Math.max(0,Math.min(CO.length-1,c));const y=kh.scrollTop+kh.clientHeight/2;kh.style.setProperty('--co',CO[m]);kh.scrollTop=y*CO[m]/cu-kh.clientHeight/2;kh.scrollLeft=(kh.scrollWidth-kh.clientWidth)/2;zb[0].disabled=!m;zb[1].disabled=m===CO.length-1};
zb.forEach(b=>b.onclick=()=>phong(m+ +b.dataset.co));
function mo(k){const[n,t,h]=BC[k];$('h2',doc).textContent=t;$('.thanh span',doc).textContent=n;$('.nut-thanh a',doc).href=`assets/pdf/bai-${k}.pdf`;
  kh.replaceChildren(...Array.from({length:n},(_,i)=>{const e=new Image(1400,h);e.loading=i<2?'eager':'lazy';e.alt=`${t}, trang ${i+1}`;e.src=`assets/trang/b${k}-${i+1}.webp`;return e}));
  doc.showModal();document.documentElement.style.overflow='hidden';phong(2);kh.scrollTop=0;kh.focus({preventScroll:true});dem()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-doc]');b&&mo(+b.dataset.doc)});
doc.addEventListener('click',e=>{if(e.target===doc||e.target.closest('[data-dong]'))doc.close()});
doc.addEventListener('close',()=>{document.documentElement.style.overflow='';kh.replaceChildren()});

/* ---- mục đang xem ---- */
const NA=$$('#nav nav a'),PH=NA.map(a=>$(a.hash)),oN=()=>{let k=-1;PH.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=i});NA.forEach((a,i)=>a.classList.toggle('dang',i===k))};
let oc=0;addEventListener('scroll',()=>{oc||(oc=requestAnimationFrame(()=>{oc=0;oN();$('#nav').classList.toggle('cuon',scrollY>40)}))},{passive:true});oN();
