import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, X, Copy, Instagram, Palette, PanelsTopLeft, Megaphone } from 'lucide-react'
import './App.css'

const instagramUrl = 'https://www.instagram.com/kreative__media_/'
const services = [
  { number:'01', icon:Palette, title:'Branding & Brand Identity', short:'Logo se lekar poori pehchan — jo dekhte hi yaad rahe.', tag:'Pehchan banao', description:'Har bade brand ki shuruaat ek saaf pehchan se hoti hai. Hum aapke business ko samajh kar aisi identity banate hain jo board par, visiting card par aur Instagram par — har jagah ek jaisi aur premium lage.', best:'Naye businesses aur woh brands jo apna purana look fresh karna chahte hain.', includes:['Logo design','Colour & typography system','Brand guidelines','Visiting card & stationery design'] },
  { number:'02', icon:Instagram, title:'Social Media Management', short:'Reels, carousels aur posts — regular, planned aur on-brand.', tag:'Roz dikho, roz badho', description:'Sirf post karna kaafi nahi — sahi content, sahi time par, sahi audience ke liye. Hum aapke liye poora content plan banate hain taaki aapka page active bhi rahe aur professional bhi lage.', best:'Shops, cafes, hospitals aur local businesses jo Instagram par customers tak pahunchna chahte hain.', includes:['Reels & carousel design','Monthly content calendar','Captions, hashtags & keywords','Profile setup, bio & highlights'] },
  { number:'03', icon:PanelsTopLeft, title:'Website Design & Development', short:'Fast, mobile-friendly website jo enquiry laaye, sirf dikhe nahi.', tag:'Online dukaan, 24×7', description:'Aaj customer pehle Google par dekhta hai, phir dukaan par aata hai. Hum aisi website banate hain jo phone par tez khule, saaf dikhe aur visitor ko seedha call ya WhatsApp tak le jaaye.', best:'Businesses jo Google par milna chahte hain aur online enquiry lena chahte hain.', includes:['Landing page & business website','Mobile-first responsive design','WhatsApp enquiry setup','Google par dikhne ki basic taiyaari'] },
  { number:'04', icon:Megaphone, title:'Digital Marketing', short:'Ads aur local visibility — sahi logon tak, sahi budget me.', tag:'Customers tak pahuncho', description:'Achha design tabhi kaam karega jab log use dekhenge. Meta Ads, Google Business Profile aur WhatsApp marketing se hum aapke aas-paas ke sahi customers tak aapka message pahunchate hain.', best:'Local businesses jo apne sheher aur aas-paas ke ilaake me zyada customers chahte hain.', includes:['Meta Ads (Facebook & Instagram)','Google Business Profile setup','WhatsApp marketing','Content strategy & analytics'] },
]
const marqueeItems=['Branding','Social Media','Websites','Digital Marketing','Logo Design','Reels & Carousels']

export default function App(){
 const [active,setActive]=useState(0),[contactOpen,setContactOpen]=useState(false),[copied,setCopied]=useState(false)
 const service=services[active]
 const copyHandle=async()=>{try{await navigator.clipboard.writeText('@kreative__media_');setCopied(true);window.setTimeout(()=>setCopied(false),1800)}catch{window.open(instagramUrl,'_blank','noopener,noreferrer')}}
 return <>
  <header className="site-header"><div className="nav-shell">
   <nav className="nav-side nav-left" aria-label="Main navigation"><a href="#services">Services</a><a href="#services">What we do</a></nav>
   <a className="wordmark" href="#top" aria-label="Kreative Media home">Kreative <i>Media</i></a>
   <div className="nav-side nav-right"><button className="nav-cta" onClick={()=>setContactOpen(true)}>Start a Project <ArrowUpRight size={16}/></button></div>
   <a className="mobile-cta" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Contact on Instagram"><ArrowUpRight size={19}/></a>
  </div></header>
  <main id="top">
   <section className="hero"><div className="hero-image"/><div className="hero-shade"/>
    <div className="hero-inner"><motion.div className="hero-copy" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
     <div className="eyebrow"><span className="eyebrow-dot"/> Design & digital creative agency <span>·</span> Jamner, Maharashtra</div>
     <h1>We build<br/>brands that<br/><em>stand out.</em></h1>
     <p className="hero-description">Startup ho ya local business — branding, social media, websites aur digital marketing, sab kuch ek hi jagah. Pehle aapke business ko samajhte hain, phir aisi pehchan banate hain jo logon ko yaad rahe.</p>
     <div className="hero-actions"><button className="button button-primary" onClick={()=>setContactOpen(true)}>Start a Project <ArrowUpRight size={17}/></button><a className="button button-outline" href="#services">Explore Services <span>↓</span></a></div>
    </motion.div>
    <div className="hero-trust"><span>Startup-friendly<br/>pricing</span><i/><span>Sab services ek hi<br/>roof ke neeche</span><i/><span>Jalgaon district ke<br/>businesses ke liye</span></div><div className="hero-index">01 <span>/</span> 04</div></div>
    <div className="hero-bottom-line"><span>Independent creative studio</span><span>Scroll to explore <b>↓</b></span></div>
   </section>
   <section className="services-section" id="services"><div className="section-shell">
    <div className="section-heading"><div><span className="section-kicker">WHAT WE DO</span><h2>Ek agency,<br/><em>chaar superpowers.</em></h2></div><p>Kisi bhi service ko select karo — usme kya-kya milega, sab detail yahin dekho.</p></div>
    <div className="service-layout"><div className="service-list" role="tablist" aria-label="Kreative Media services">{services.map((item,index)=>{const Icon=item.icon;return <button key={item.number} className={`service-item ${active===index?'is-active':''}`} role="tab" aria-selected={active===index} onClick={()=>setActive(index)}><span className="service-number">{item.number}</span><span className="service-icon"><Icon size={20} strokeWidth={1.6}/></span><span className="service-name">{item.title}</span><ArrowUpRight className="service-arrow" size={19}/></button>})}</div>
     <div className="service-detail" role="tabpanel"><AnimatePresence mode="wait"><motion.div key={service.number} className="detail-content" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.28}}>
      <span className="detail-tag">{service.tag}</span><h3>{service.title}</h3><p className="detail-description">{service.description}</p><p className="detail-best"><strong>Best for:</strong> {service.best}</p>
      <div className="includes-block"><span className="includes-title">Isme kya-kya milega</span><ul>{service.includes.map(item=><li key={item}><span><Check size={13}/></span>{item}</li>)}</ul></div>
      <button className="detail-link" onClick={()=>setContactOpen(true)}>Is service ke liye baat karo <ArrowUpRight size={17}/></button>
     </motion.div></AnimatePresence><div className="detail-watermark">{service.number}</div></div>
    </div>
   </div></section>
   <section className="marquee-section" aria-label="Our services"><div className="marquee-track">{[...marqueeItems,...marqueeItems].map((item,i)=><span key={item+i}>{item}<b>✳</b></span>)}</div></section>
   <footer className="site-footer"><div className="footer-top"><a className="footer-wordmark" href="#top">Kreative <i>Media</i><sup>®</sup></a><p>We build brands that stand out.</p><a className="footer-contact" href={instagramUrl} target="_blank" rel="noreferrer">Let’s talk <ArrowUpRight size={17}/></a></div><div className="footer-bottom"><span>Kreative Media · Jamner, Maharashtra</span><a href={instagramUrl} target="_blank" rel="noreferrer">@kreative__media_ <ArrowUpRight size={14}/></a><span>© Kreative Media</span></div></footer>
  </main>
  <AnimatePresence>{contactOpen&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)setContactOpen(false)}}>
   <motion.section className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-title" initial={{y:28,opacity:0}} animate={{y:0,opacity:1}} exit={{y:20,opacity:0}}><button className="modal-close" onClick={()=>setContactOpen(false)} aria-label="Close"><X size={19}/></button>
    <span className="section-kicker">START A CONVERSATION</span><h2 id="contact-title">Chalo, baat karte hain.</h2><p>Apne business ke baare me batao — branding, social media, website ya marketing, jo bhi chahiye. Instagram par DM karo, wahi se shuruaat karte hain.</p>
    <div className="handle-row"><strong>@kreative__media_</strong><button onClick={copyHandle}><Copy size={15}/>{copied?'Copied':'Copy'}</button></div><a className="button button-primary modal-instagram" href={instagramUrl} target="_blank" rel="noreferrer">Instagram par message karo <ArrowUpRight size={17}/></a>
   </motion.section></motion.div>}</AnimatePresence>
 </>
}
