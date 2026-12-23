import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, X, Copy, Camera, Palette, PanelsTopLeft, Megaphone } from 'lucide-react'
import { INSTAGRAM_URL, INSTAGRAM_HANDLE } from './config'
import './App.css'

const services = [
  { number:'01', icon:Palette, title:'Branding & Brand Identity', tag:'Build a clear identity', description:'Every memorable brand starts with a clear identity. We create a distinctive visual system that feels consistent across your storefront, stationery and digital platforms.', best:'New businesses and established brands ready for a fresh, consistent identity.', includes:['Logo design','Colour & typography system','Brand guidelines','Visiting card & stationery design'] },
  { number:'02', icon:Camera, title:'Social Media Management', tag:'Stay visible and consistent', description:'A strong social presence takes more than occasional posts. We plan and create consistent, on-brand content that keeps your audience informed and engaged.', best:'Local businesses looking to build a professional and active social media presence.', includes:['Reels & carousel design','Monthly content calendar','Captions, hashtags & keywords','Profile setup, bio & highlights'] },
  { number:'03', icon:PanelsTopLeft, title:'Website Design & Development', tag:'Your business, online', description:'Your website is often the first impression of your business. We build fast, responsive websites that clearly present your services and make it easy for visitors to get in touch.', best:'Businesses that want a credible online presence and a simple way to receive enquiries.', includes:['Landing page & business website','Mobile-first responsive design','WhatsApp enquiry setup','Search-ready website structure'] },
  { number:'04', icon:Megaphone, title:'Digital Marketing', tag:'Reach the right audience', description:'Good creative work needs the right reach. We help your business connect with relevant audiences through focused campaigns and a stronger local digital presence.', best:'Local businesses looking to improve visibility and reach more relevant customers.', includes:['Meta Ads (Facebook & Instagram)','Google Business Profile setup','WhatsApp marketing','Content strategy & analytics'] },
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
        <span className="hero-rail" aria-hidden="true"><span>INDEPENDENT CREATIVE STUDIO</span></span>
        <div className="hero-photo"/><div className="hero-gradient"/>
        <div className="hero-inner">
          <motion.div className="hero-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8,ease:'easeOut'}}>
            <div className="eyebrow"><span/> Design & digital creative agency · Jamner, Maharashtra</div>
            <h1>We build<br/>brands that<br/><em>stand out.</em></h1>
            <p className="intro">From brand identity and social media to websites and digital marketing, we bring the essentials together in one place. We take time to understand your business and create work that helps it stand out.</p>
            <div className="actions"><button className="btn primary" onClick={()=>setContactOpen(true)}>Start a Project <ArrowUpRight size={17}/></button><a className="btn ghost" href="#services">Explore Services <span>↓</span></a></div>
          </motion.div>
          <div className="trust"><span>Startup-friendly<br/>approach</span><i/><span>Creative services<br/>under one roof</span><i/><span>For businesses across<br/>Jalgaon district</span></div>
          <span className="hero-count">01 <b>/</b> 04</span>
        </div>
        <div className="hero-foot"><span>Independent creative studio</span><span>Scroll to explore ↓</span></div>
      </section>

      <section className="services" id="services"><div className="shell">
        <motion.div className="section-head" initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.65,ease:"easeOut"}}><div><span className="kicker">WHAT WE DO</span><h2>One studio,<br/><em>four ways to grow.</em></h2></div><p>Explore each service to see how we can support your business.</p></motion.div>
        <div className="service-layout">
          <div className="service-list" role="tablist" aria-label="Kreative Media services">
            {services.map((item,index)=>{const Icon=item.icon;return <motion.button key={item.number} className={`service-tab ${active===index?'active':''}`} role="tab" aria-selected={active===index} onClick={()=>setActive(index)} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.45,delay:index*.07,ease:'easeOut'}}><span className="number">{item.number}</span><span className="service-icon"><Icon size={20}/></span><span className="service-title">{item.title}</span><ArrowUpRight className="tab-arrow" size={19}/></motion.button>})}
          </div>
          <div className="detail" role="tabpanel"><AnimatePresence mode="wait"><motion.div key={service.number} className="detail-content" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.25}}>
            <span className="tag">{service.tag}</span><h3>{service.title}</h3><p>{service.description}</p><div className="best"><strong>Best for:</strong> {service.best}</div>
            <span className="includes-title">What’s included</span><ul>{service.includes.map(x=><li key={x}><Check size={14}/>{x}</li>)}</ul>
            <button className="text-link" onClick={()=>setContactOpen(true)}>Discuss this service <ArrowUpRight size={17}/></button>
          </motion.div></AnimatePresence><span className="watermark">{service.number}</span></div>
        </div>
      </div></section>

      <section className="ticker" aria-label="Our services"><div className="ticker-track">{[...ticker,...ticker].map((x,i)=><span key={x+i}>{x}<b>✳</b></span>)}</div></section>
      <footer className="footer"><div className="footer-main"><a className="footer-brand" href="#top">Kreative <i>Media</i><sup>®</sup></a><p>We build brands that stand out.</p><button onClick={()=>setContactOpen(true)}>Let’s talk <ArrowUpRight size={17}/></button></div><div className="footer-bottom"><span>Kreative Media · Jamner, Maharashtra</span><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">{INSTAGRAM_HANDLE} <ArrowUpRight size={14}/></a><span>© Kreative Media</span></div></footer>
    </main>

    <AnimatePresence>{contactOpen&&<motion.div className="backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)setContactOpen(false)}}>
      <motion.section className="modal" role="dialog" aria-modal="true" aria-labelledby="contact-title" initial={{y:25,opacity:0}} animate={{y:0,opacity:1}} exit={{y:18,opacity:0}}>
        <button className="close" onClick={()=>setContactOpen(false)} aria-label="Close"><X size={19}/></button>
        <span className="kicker">START A CONVERSATION</span><h2 id="contact-title">Let’s start a conversation.</h2>
        <p>Tell us a little about your project. Whether you need branding, social media, a website or digital marketing, send us a message and we’ll take it from there.</p>
        <div className="handle"><strong>{INSTAGRAM_HANDLE}</strong><button onClick={copyHandle}><Copy size={15}/>{copied?'Copied':'Copy'}</button></div>
        <button className="btn primary full" onClick={goToInstagram}>Message us on Instagram <ArrowUpRight size={17}/></button>
      </motion.section>
    </motion.div>}</AnimatePresence>
  </>
}
