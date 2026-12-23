import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, X, Copy, Camera, Palette, PanelsTopLeft, Megaphone } from 'lucide-react'
import { INSTAGRAM_URL, INSTAGRAM_HANDLE } from './config'
import './App.css'

const services = [
  { number:'01', icon:Palette, title:'Branding & Brand Identity', tag:'Pehchan banao', description:'Har bade brand ki shuruaat ek saaf pehchan se hoti hai. Hum aapke business ko samajh kar aisi identity banate hain jo board par, visiting card par aur Instagram par — har jagah ek jaisi aur premium lage.', best:'Naye businesses aur woh brands jo apna purana look fresh karna chahte hain.', includes:['Logo design','Colour & typography system','Brand guidelines','Visiting card & stationery design'] },
  { number:'02', icon:Camera, title:'Social Media Management', tag:'Roz dikho, roz badho', description:'Sirf post karna kaafi nahi — sahi content, sahi time par, sahi audience ke liye. Hum aapke liye poora content plan banate hain taaki aapka page active bhi rahe aur professional bhi lage.', best:'Shops, cafes, hospitals aur local businesses jo Instagram par customers tak pahunchna chahte hain.', includes:['Reels & carousel design','Monthly content calendar','Captions, hashtags & keywords','Profile setup, bio & highlights'] },
  { number:'03', icon:PanelsTopLeft, title:'Website Design & Development', tag:'Online dukaan, 24×7', description:'Aaj customer pehle Google par dekhta hai, phir dukaan par aata hai. Hum aisi website banate hain jo phone par tez khule, saaf dikhe aur visitor ko seedha call ya WhatsApp tak le jaaye.', best:'Businesses jo Google par milna chahte hain aur online enquiry lena chahte hain.', includes:['Landing page & business website','Mobile-first responsive design','WhatsApp enquiry setup','Google par dikhne ki basic taiyaari'] },
  { number:'04', icon:Megaphone, title:'Digital Marketing', tag:'Customers tak pahuncho', description:'Achha design tabhi kaam karega jab log use dekhenge. Meta Ads, Google Business Profile aur WhatsApp marketing se hum aapke aas-paas ke sahi customers tak aapka message pahunchate hain.', best:'Local businesses jo apne sheher aur aas-paas ke ilaake me zyada customers chahte hain.', includes:['Meta Ads (Facebook & Instagram)','Google Business Profile setup','WhatsApp marketing','Content strategy & analytics'] },
]
const ticker = ['Branding','Social Media','Websites','Digital Marketing','Logo Design','Reels & Carousels']

export default function App() {
  const [active,setActive] = useState(0)
  const [contactOpen,setContactOpen] = useState(false)
  const [copied,setCopied] = useState(false)
  const service = services[active]
  const copyHandle = async () => {
    try { await navigator.clipboard.writeText(INSTAGRAM_HANDLE); setCopied(true); window.setTimeout(()=>setCopied(false),1600) }
    catch { window.open(INSTAGRAM_URL,'_blank','noopener,noreferrer') }
  }
  const goToInstagram = () => window.open(INSTAGRAM_URL,'_blank','noopener,noreferrer')

  return <>
    <header className="header"><div className="nav">
      <nav className="nav-links"><a href="#services">Services</a><a href="#services">What we do</a></nav>
      <a className="brand" href="#top">Kreative <i>Media</i></a>
      <button className="nav-cta" onClick={()=>setContactOpen(true)}>Start a Project <ArrowUpRight size={16}/></button>
      <button className="mobile-cta" onClick={goToInstagram} aria-label="Contact on Instagram"><ArrowUpRight/></button>
    </div></header>
    <main id="top">
      <section className="hero">
        <div className="hero-photo"/><div className="hero-gradient"/>
        <div className="hero-inner">
          <motion.div className="hero-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8,ease:'easeOut'}}>
            <div className="eyebrow"><span/> Design & digital creative agency · Jamner, Maharashtra</div>
            <h1>We build<br/>brands that<br/><em>stand out.</em></h1>
            <p className="intro">Startup ho ya local business — branding, social media, websites aur digital marketing, sab kuch ek hi jagah. Pehle aapke business ko samajhte hain, phir aisi pehchan banate hain jo logon ko yaad rahe.</p>
            <div className="actions"><button className="btn primary" onClick={()=>setContactOpen(true)}>Start a Project <ArrowUpRight size={17}/></button><a className="btn ghost" href="#services">Explore Services <span>↓</span></a></div>
          </motion.div>
          <div className="trust"><span>Startup-friendly<br/>pricing</span><i/><span>Sab services ek hi<br/>roof ke neeche</span><i/><span>Jalgaon district ke<br/>businesses ke liye</span></div>
          <span className="hero-count">01 <b>/</b> 04</span>
        </div>
        <div className="hero-foot"><span>Independent creative studio</span><span>Scroll to explore ↓</span></div>
      </section>

      <section className="services" id="services"><div className="shell">
        <div className="section-head"><div><span className="kicker">WHAT WE DO</span><h2>Ek agency,<br/><em>chaar superpowers.</em></h2></div><p>Kisi bhi card par tap karo — us service me kya-kya milega, sab detail yahin dikhega.</p></div>
        <div className="service-layout">
          <div className="service-list" role="tablist" aria-label="Kreative Media services">
            {services.map((item,index)=>{const Icon=item.icon;return <button key={item.number} className={`service-tab ${active===index?'active':''}`} role="tab" aria-selected={active===index} onClick={()=>setActive(index)}><span className="number">{item.number}</span><span className="service-icon"><Icon size={20}/></span><span className="service-title">{item.title}</span><ArrowUpRight className="tab-arrow" size={19}/></button>})}
          </div>
          <div className="detail" role="tabpanel"><AnimatePresence mode="wait"><motion.div key={service.number} className="detail-content" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.25}}>
            <span className="tag">{service.tag}</span><h3>{service.title}</h3><p>{service.description}</p><div className="best"><strong>Best for:</strong> {service.best}</div>
            <span className="includes-title">Isme kya-kya milega</span><ul>{service.includes.map(x=><li key={x}><Check size={14}/>{x}</li>)}</ul>
            <button className="text-link" onClick={()=>setContactOpen(true)}>Is service ke liye baat karo <ArrowUpRight size={17}/></button>
          </motion.div></AnimatePresence><span className="watermark">{service.number}</span></div>
        </div>
      </div></section>

      <section className="ticker" aria-label="Our services"><div className="ticker-track">{[...ticker,...ticker].map((x,i)=><span key={x+i}>{x}<b>✳</b></span>)}</div></section>
      <footer className="footer"><div className="footer-main"><a className="footer-brand" href="#top">Kreative <i>Media</i><sup>®</sup></a><p>We build brands that stand out.</p><button onClick={()=>setContactOpen(true)}>Let’s talk <ArrowUpRight size={17}/></button></div><div className="footer-bottom"><span>Kreative Media · Jamner, Maharashtra</span><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">{INSTAGRAM_HANDLE} <ArrowUpRight size={14}/></a><span>© Kreative Media</span></div></footer>
    </main>

    <AnimatePresence>{contactOpen&&<motion.div className="backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)setContactOpen(false)}}>
      <motion.section className="modal" role="dialog" aria-modal="true" aria-labelledby="contact-title" initial={{y:25,opacity:0}} animate={{y:0,opacity:1}} exit={{y:18,opacity:0}}>
        <button className="close" onClick={()=>setContactOpen(false)} aria-label="Close"><X size={19}/></button>
        <span className="kicker">START A CONVERSATION</span><h2 id="contact-title">Chalo, baat karte hain.</h2>
        <p>Apne business ke baare me batao — branding, social media, website ya marketing, jo bhi chahiye. Instagram par DM karo, wahi se shuruaat karte hain.</p>
        <div className="handle"><strong>{INSTAGRAM_HANDLE}</strong><button onClick={copyHandle}><Copy size={15}/>{copied?'Copied':'Copy'}</button></div>
        <button className="btn primary full" onClick={goToInstagram}>Instagram par message karo <ArrowUpRight size={17}/></button>
      </motion.section>
    </motion.div>}</AnimatePresence>
  </>
}
