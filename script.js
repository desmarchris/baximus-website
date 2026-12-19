const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu(focus = false) { menuButton.setAttribute('aria-expanded', 'false'); navigation.classList.remove('open'); if(focus) menuButton.focus(); }
menuButton.addEventListener('click', () => {const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('open', open);});
navigation.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {navigation.style.transition='none'; closeMenu(); navigation.offsetHeight; navigation.style.transition='';}));
document.addEventListener('keydown', e => {if(e.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);});
const wide = matchMedia('(min-width:761px)'); wide.addEventListener('change', () => closeMenu());
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let observer;
function setMotion() {
  observer?.disconnect(); document.querySelectorAll('.reveal').forEach(el=>el.classList.remove('pending'));
  document.documentElement.classList.toggle('motion-ready', !reduced.matches);
  if(reduced.matches) {document.querySelector('.hero-copy').style.cssText='';document.querySelector('.hero-photo').style.cssText='';return;}
  observer = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');entry.target.classList.remove('pending');observer.unobserve(entry.target);}}),{threshold:0.08});
  document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top > innerHeight){el.classList.add('pending');observer.observe(el);}});
  updateScroll();
}
let scheduled = false;
function updateScroll(){scheduled=false;if(reduced.matches || document.hidden)return;const hero=document.querySelector('.hero');const y=Math.max(0,-hero.getBoundingClientRect().top);const p=Math.min(1,y/hero.offsetHeight);if(p<1){document.querySelector('.hero-photo').style.transform=`scale(1.06) translateY(${p*26}px)`;if(wide.matches){document.querySelector('.hero-copy').style.transform=`translateY(${p*18}px) scale(${1-p*.025})`;document.querySelector('.hero-copy').style.opacity=String(1-p*.22);}else{document.querySelector('.hero-copy').style.cssText='';}}}
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll);}},{passive:true});
addEventListener('resize',()=>{updateScroll();});reduced.addEventListener('change',setMotion);document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateScroll();});setMotion();
const contactForm=document.querySelector('#contact-form');const formLoaded=Date.now();contactForm.addEventListener('submit',async event=>{event.preventDefault();const form=event.currentTarget;const note=document.querySelector('#form-note');const button=form.querySelector('button');if(!form.reportValidity())return;const data=new FormData(form);const payload={name:String(data.get('name')).trim(),email:String(data.get('email')).trim(),message:String(data.get('message')).trim(),company:String(data.get('hp-check')||''),elapsed:Date.now()-formLoaded};if(!payload.name||!payload.message){note.textContent='Please add your name and a short message.';return;}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)){note.textContent='Please check your email address.';form.querySelector('#email').focus();return;}button.disabled=true;note.textContent='Sending…';try{const res=await fetch(form.dataset.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const out=await res.json().catch(()=>({}));if(!res.ok||!out.ok)throw new Error(out.error||res.status);form.classList.add('sent');form.innerHTML='<div class="form-thanks" role="status" tabindex="-1"><p class="eyebrow">MESSAGE SENT</p><h3>Thank you, '+payload.name.split(' ')[0].replace(/[<>&"]/g,'')+'.</h3><p>Your note is on its way to our team. We’ll reply to '+payload.email.replace(/[<>&"]/g,'')+' soon.</p></div>';form.querySelector('.form-thanks').focus();}catch(err){button.disabled=false;note.innerHTML='That didn’t go through. Please try again, or email <a href="mailto:gofurther@baximus.com">gofurther@baximus.com</a>.';}});
// Logo carousel: duplicate the set once so the loop is seamless. Clones are hidden from screen readers.
const track=document.querySelector('.marquee-track');if(track){[...track.children].forEach(li=>{const c=li.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('img').forEach(i=>i.alt='');track.appendChild(c);});}
// Logos sit in a moving strip, so lazy loading would show blanks. Load the rest once the page is ready.
addEventListener('load',()=>document.querySelectorAll('.marquee img[loading]').forEach(i=>i.loading='eager'));
