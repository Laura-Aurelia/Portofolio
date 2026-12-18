import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {motion, useReducedMotion} from 'framer-motion';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-600.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import {githubProfileUrl, projects} from './projects';
import {ProjectCard} from './ProjectCard';
import {EmailContact} from './EmailContact';
import {Player} from './Player';
import './style.css';

const sections = [['index','Index'],['about','About'],['works','Selected Works'],['notes','Liner Notes']];
const certifications = [
  {title:'AWS Certified Developer – Associate', date:'Nov 2026', file:'Laura-Aurelia-AWS-Developer-Associate.pdf'},
  {title:'AWS Certified Cloud Practitioner', date:'Nov 2026', file:'Laura-Aurelia-AWS-Cloud-Practitioner.pdf'},
  {
    title:'Informatics Festival and Competition 2026',
    date:'Oct 2026',
    files:[
      {label:'Peserta', file:'Laura-Aurelia-INVENTION-2026-Peserta.pdf'},
      {label:'Pelatihan I', file:'Laura-Aurelia-INVENTION-2026-Pelatihan-I.pdf'},
      {label:'Pelatihan II', file:'Laura-Aurelia-INVENTION-2026-Pelatihan-II.pdf'}
    ]
  },
  {title:'Oracle Agentic AI Certified Foundations Associate', date:'Sep 2026', file:'Laura-Aurelia-Oracle-Agentic-AI.pdf'},
  {title:'Oracle AI Database Certified Foundations Associate', date:'Sep 2026', file:'Laura-Aurelia-Oracle-AI-Database.pdf'}
];
const pad = n => String(n).padStart(2,'0');
function Wave({className=''}) {
  return <svg className={className} viewBox="0 0 56 24" fill="none" aria-hidden="true">{[0,1,2].map(i=><path key={i} d={'M1 '+(7+i*4)+' C11 '+(-5+i*4)+' 16 '+(17+i*4)+' 27 '+(7+i*4)+' S44 '+(0+i*4)+' 55 '+(7+i*4)} stroke="currentColor"/>)}</svg>;
}
function Constellation(){
  return <svg className="stars" viewBox="0 0 150 100" aria-hidden="true"><path d="m8 60 32 -25 38 12 19 -33 39 9" fill="none" stroke="currentColor" strokeWidth=".65" strokeDasharray="2 3"/>{[[8,60],[40,35],[78,47],[97,14],[136,23]].map(([x,y])=><path key={x} fill="currentColor" d={`M${x} ${y-4}l1 3 3 1-3 1-1 3-1-3-3-1 3-1z`}/>)}</svg>;
}
function Album(){
  return <figure className="album"><div className="record" aria-hidden="true"><i/></div><div className="sleeve"><div className="jacket"><img className="jacket-photo" src="/laura-profile-2.webp" alt="Laura Aurelia portrait" width={1087} height={1447} fetchPriority="high"/><div className="jacket-meta">LAURA AURELIA <span>♒</span></div><div className="cover-title">ripples<br/><em>&amp; logic</em></div><div className="jacket-bottom"><Wave/> <span></span></div></div></div><figcaption><span className="capline"/> <i> </i></figcaption></figure>;
}
function Reveal({children}){
  const reduced = useReducedMotion();
  return <motion.div initial={reduced ? false : {opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.06}} transition={{duration:.85,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
function Heading({n,title}){return <div className="heading"><span className="mono">{n} /</span><h2>{title}</h2><i/></div>;}
function Works(){
  const [filter,setFilter]=useState('All');
  return <section id="works" className="section"><Heading n="03" title="Selected Works"/><div className="filters" role="group" aria-label="Filter projects">{[['All','All Tracks'],['A','Side A: Backend & QA'],['B','Side B: UI/UX & Mobile']].map(([v,label])=><button key={v} aria-pressed={v===filter} onClick={()=>setFilter(v)}>{label}</button>)}</div>
    <div className="projects">{projects.map((p,i)=>filter==='All'||filter===p.side ? <ProjectCard key={p.name} project={p} number={pad(i+1)}/>:null)}</div></section>;
}
function App(){
  const [active,setActive]=useState('index');
  useEffect(()=>{
    const sync=()=>{const current=[...document.querySelectorAll('main section[id]')].reverse().find(section=>section.getBoundingClientRect().top<=160);setActive(current?.id || 'index')};
    sync(); window.addEventListener('scroll',sync,{passive:true});
    const glow=document.querySelector('.glow');
    const move=e=>{if(!matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches)return; glow.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;glow.classList.toggle('large',Boolean(e.target.closest('a,button,article,summary')))};
    window.addEventListener('pointermove',move);
    return ()=>{window.removeEventListener('scroll',sync);window.removeEventListener('pointermove',move)};
  },[]);
  return <><a className="skip" href="#main">Skip to content</a><header><div className="bar"><a className="brand" href="#index" aria-label="Laura Aurelia home"><span className="brand-disc"/>Laura <em>Aurelia</em></a><nav aria-label="Main navigation">{sections.map(([id,title],i)=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined}><small>{pad(i+1)}.</small> {title}</a>)}</nav><a className="contact-short" href="#contact">Get in touch ↗</a></div></header>
  <main id="main"><section id="index" className="hero"><div className="hero-inner"><div className="intro"><h1>Laura <em>Aurelia</em><sup>✧</sup></h1><div className="role">Software Developer <em>&amp;</em> UI/UX Designer</div><p>Information Technology student crafting resilient backend architectures, automated test suites, and human-centered digital interfaces.</p><div className="hero-actions"><a className="ticket" href="#works"><b aria-hidden="true">▶</b> Play Tracklist ↓</a><a className="resume-download" href="/Laura-Aurelia-Resume.pdf" download="Laura-Aurelia-Resume.pdf">Download résumé <small>PDF ↓</small></a></div></div><div className="art"><Constellation/><Album/></div></div>
  <svg className="tide" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">{Array.from({length:9},(_,i)=><path key={i} fill="none" stroke="currentColor" strokeWidth=".8" d={`M-20 ${90+i*5} C230 ${160-i*3},325 ${-30+i*3},590 ${69+i*4} S900 ${110-i*4},1090 ${70+i*3} S1310 ${12+i*3},1470 ${42+i*4}`}/>)}</svg></section>
  <section id="about" className="section"><Heading n="02" title="About"/><Reveal><div className="about-grid"><figure className="portrait"><div><img src="/laura-profile-1.webp" alt="Laura Aurelia" width={1086} height={1448} loading="lazy"/></div><figcaption>LAURA AURELIA <i>35 MM</i></figcaption></figure><div className="bio"><h3>From transactions<br/>to <em>interfaces.</em></h3><p>I’m Laura, an Information Technology student at Institut Teknologi Del. I like working through the details of a purchase, from the database lock that keeps the last item in stock to the checkout screen a shopper sees.</p><p>I use automated tests to check how systems behave under pressure, and usability research to understand how people move through them.</p><div className="milestones"><div><b>3.60 <em>/ 4.00</em></b><span>Diploma III in Information Technology</span></div><div><b>Top 15</b><span>INVENTION 2026 · UI/UX Design<br/>Universitas Udayana</span></div></div></div></div></Reveal></section>
  <Works/><section id="notes" className="section notes"><Heading n="04" title="Liner Notes"/><Reveal><div className="note-grid">{[['Backend & Databases','PHP, Laravel 12, Go, SQL, PostgreSQL, MySQL, REST APIs, Nginx'],['QA & Performance Testing','PHPUnit, Katalon Studio, Grafana k6, Postman'],['Frontend & UI/UX','Figma, FigJam, Flutter, Dart, Unity 6 (C#), Bootstrap']].map(([t,b])=><div key={t}><h3>{t}</h3><p>{b}</p></div>)}<div><h3>Certifications</h3><ul className="cert-list">{certifications.map(c=>c.files ? <li key={c.title} className="cert-group"><div className="cert-info"><span className="cert-title">{c.title}</span><small>{c.date}</small></div><ol className="cert-sublist">{c.files.map((item,i)=><li key={item.file}><a className="cert-sublabel" href={'/certificates/'+item.file} target="_blank" rel="noopener noreferrer">{i+1}. {item.label}</a><a className="cert-download" href={'/certificates/'+item.file} download={item.file} aria-label={`Download ${c.title} — ${item.label} certificate PDF`}>PDF ↓</a></li>)}</ol></li> : <li key={c.file}><div className="cert-info"><a className="cert-title" href={'/certificates/'+c.file} target="_blank" rel="noopener noreferrer">{c.title}</a><small>{c.date}</small></div><a className="cert-download" href={'/certificates/'+c.file} download={c.file} aria-label={`Download ${c.title} certificate PDF`}>PDF ↓</a></li>)}</ul></div></div></Reveal></section>
  <section id="contact" className="section"><Heading n="05" title="Contact"/><div className="contact-grid"><div><h3>Get in <em>touch.</em></h3><p>Tarutung / Balige, North Sumatra, Indonesia</p></div><div className="links"><EmailContact/>{[['LinkedIn','in/laura-aurelia','https://linkedin.com/in/laura-aurelia'],['WhatsApp','+62 852-1734-7907','https://wa.me/6285217347907']].map(([t,v,url])=><a key={t} href={url}><small>{t}</small><span>{v}</span>↗</a>)}
    {githubProfileUrl ? <a href={githubProfileUrl}><small>GitHub</small><span>View profile</span>↗</a> :
      <div className="github-pending"><small>GitHub</small><span>Coming soon</span></div>}
    </div></div></section></main><footer>© 2026 Laura Aurelia <Wave/></footer><Player/><div className="glow" aria-hidden="true"/></>;
}
createRoot(document.getElementById('root')).render(<App/>);
