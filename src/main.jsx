import React from 'react'
import ReactDOM from 'react-dom/client'
import { motion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  Brain,
  Building2,
  CalendarDays,
  ChevronDown,
  Clock3,
  Globe,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Pill,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Video,
  Waves,
  Instagram,
  Linkedin,
  Facebook
} from 'lucide-react'
import './styles.css'

const centers = [
  {name:'American Medical and MCH Center', desc:'Speciality and subspeciality center for Internal Medicine, Maternal & Child Health, and Travel Medicine.', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZwnXFfTeIdLYnYfeTSid5Ond_TQs4g6RHyg&s', website:'https://amcethiopia.com/', booking:'https://amcethiopia.com/book-an-appointment-american-medical-center-ethiopia.html', address:'Inside Sunshine Real Estate Compound, around CMC, Addis Ababa', hours:'24/7', emergency:true, phone:'+251 11 667 6666', services:['Internal Medicine','Cardiology','Oncology','OBGYN','Travel Medicine','ICU/NICU','Ambulance','Telemedicine']},
  {name:'Samaritan Surgical Center', desc:'Comprehensive Surgical Center', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsJgbPRC9CiggidrqdWgJQNoqNMszgeLNDVg&s', website:'https://www.samaritansc.com/', booking:'https://drsamuelhailu.com/booking/', address:'Addis Ababa, Ethiopia', hours:'Mon–Sat 8:00–20:00', emergency:false, phone:'+251 11 000 0000', services:['General Surgery','ENT','Urology','Orthopedics','Neurosurgery','Plastic Surgery','Dialysis','Surgical ICU']},
  {name:'Axon Stroke and Spine Center', desc:'Comprehensive Neurology speciality and sub-speciality center', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrX-Z3du5LQyGyeRDb2278-fsdCEJpcAfD-A&s', website:'https://ethiopiastroke.com/', booking:'https://dev.ethiopiastroke.com/contact-us/', address:'Addis Ababa, Ethiopia', hours:'Mon–Sun 24 hours', emergency:true, phone:'+251 11 000 1000', services:['Stroke Care','Neurosurgery','Endovascular','Rehabilitation','EEG','EMG','ICU']},
  {name:'Habari Medical Plaza', desc:'Hub of speciality and sub-speciality healthcare services', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcEjafghV26Xt5NYZZaQ-UI9JIj_ZSXiNopw&s', website:'https://habarihealth.com/', booking:'https://habarihealth.com/', address:'Addis Ababa, Ethiopia', hours:'Daily 8:00–22:00', emergency:false, phone:'+251 11 000 2000', services:['Radiology','CT Scan','Ultrasound','X-Ray','Internal Medicine','Ophthalmology','ENT','Gastroenterology']}
]

const platforms = [
  {name:'HabariDOC', desc:'24/7 Telemedicine platform with video consultations and integrated EHR.', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIfivfFvly7kcasqJgp3DE1Jc4iB0dd3KofA&s', website:'https://habaridoc.com/', cta:'See a Doctor Now', app:'https://apps.apple.com/za/app/habaridoc/id6474964053?', play:'https://play.google.com/store/apps/details?id=com.GlobalHealthcareConsultancy.HabariDOC?'},
  {name:'Habari Pharmacy', desc:'Online pharmacy and medicine delivery platform.', logo:'https://play-lh.googleusercontent.com/yJOzcdqyI80jPDNo-aA87OHnOcRAUnp1qmRzalk204zC6RW5erho9Vli2YlTHUT7CeAAKY5kcwDiyqnxzVg-Aw=w600-h300-pc0xffffff-pd', website:'https://habaripharmacy.com/', cta:'Get Your Medicine Now'},
  {name:'Wastina', desc:'Diaspora-sponsored healthcare support platform.', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkRAV2V7lbG17qtapwg3wopIyYMHxwZbLYEg&s', website:'https://mywastina.com/', cta:'Sponsor Your Loved Ones'}
]

const ecosystem = [
  ['Medical Centers', Building2], ['Telemedicine', Video], ['Online Pharmacy', Pill], ['Diagnostics', Activity],
  ['Stroke & Spine Care', Brain], ['Surgical Care', Stethoscope], ['Travel Medicine', Globe], ['Diaspora Sponsored Healthcare', ShieldCheck]
]

function App() {
  return <div className='bg-slate-950 text-white min-h-screen'>
    <div className='fixed inset-0 -z-10 bg-cover bg-center opacity-30' style={{backgroundImage:'url(https://static.vecteezy.com/system/resources/thumbnails/036/340/720/small/gradient-digital-technology-background-network-connection-dots-and-lines-futuristic-background-for-various-design-projects-such-as-websites-presentations-print-materials-social-media-posts-free-vector.jpg)'}} />
    <header className='sticky top-0 z-40 backdrop-blur-xl bg-slate-950/60 border-b border-cyan-400/20'>
      <nav className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
        <h1 className='font-extrabold tracking-tight'>ASHA <span className='text-cyan-300'>Integrated Health Care</span></h1>
        <div className='hidden md:flex gap-6 text-sm'>
          {['Overview','Centers','Platforms','Contact'].map(s=><a key={s} href={`#${s.toLowerCase()}`} className='hover:text-cyan-300'>{s}</a>)}
        </div>
      </nav>
    </header>

    <section className='max-w-7xl mx-auto px-6 pt-20 pb-24 relative'>
      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}} className='max-w-3xl'>
        <p className='text-cyan-300 mb-4'>A Unified Healthcare Ecosystem</p>
        <h2 className='text-5xl md:text-7xl font-black leading-tight'>ASHA Integrated Health Care</h2>
        <p className='text-slate-200 mt-6 text-lg'>Connecting advanced medical centers, digital health platforms, diagnostics, telemedicine, surgery, pharmacy, and specialty care into one seamless healthcare experience.</p>
        <div className='mt-8 flex flex-wrap gap-4'>
          <a href='#centers' className='btn'>Explore Centers <ArrowRight size={18}/></a>
          <a href='#platforms' className='btn-outline'>Digital Platforms</a>
        </div>
      </motion.div>
      <div className='absolute right-6 top-10 hidden lg:block space-y-4'>
        {['Live ICU Beds', 'Telemedicine Queue', 'Patient Safety Score'].map((v,i)=><motion.div key={v} animate={{y:[0,-8,0]}} transition={{repeat:Infinity,duration:3+i}} className='glass p-4 w-64'>{v}<p className='text-cyan-300 text-2xl font-bold'>{[124,27,'98.6%'][i]}</p></motion.div>)}
      </div>
      <div className='mt-12 text-cyan-200 animate-bounce'><ChevronDown/></div>
    </section>

    <section id='overview' className='max-w-7xl mx-auto px-6 py-20'>
      <h3 className='title'>Ecosystem Overview</h3>
      <div className='grid md:grid-cols-4 gap-5 mt-8'>
        {ecosystem.map(([name,Icon],i)=><motion.div key={name} whileHover={{y:-8}} className='glass p-6'><Icon className='text-cyan-300'/><p className='mt-3 font-semibold'>{name}</p></motion.div>)}
      </div>
    </section>

    <section id='centers' className='max-w-7xl mx-auto px-6 py-20'>
      <h3 className='title'>Medical Centers</h3>
      <div className='grid lg:grid-cols-2 gap-6 mt-8'>
        {centers.map(c=><article key={c.name} className='glass p-6'>
          <div className='flex items-center gap-4'> <img src={c.logo} className='w-14 h-14 rounded-xl object-cover'/> <div><h4 className='font-bold text-xl'>{c.name}</h4><p className='text-slate-300 text-sm'>{c.desc}</p></div></div>
          <div className='mt-4 flex flex-wrap gap-2'>{c.services.map(s=><span key={s} className='tag'>{s}</span>)}</div>
          <div className='mt-4 grid sm:grid-cols-2 gap-2 text-sm text-slate-200'>
            <p className='flex gap-2'><MapPin size={16}/>{c.address}</p><p className='flex gap-2'><Phone size={16}/>{c.phone}</p>
            <p className='flex gap-2'><Clock3 size={16}/>{c.hours}</p>{c.emergency && <p className='inline-flex items-center gap-2 text-red-300'><HeartPulse size={16}/>Emergency 24/7</p>}
          </div>
          <div className='mt-5 flex flex-wrap gap-3'>
            <a className='btn-small' href={c.website} target='_blank'>Visit Website</a><a className='btn-small' href={c.booking} target='_blank'>Book Appointment</a><button className='btn-small'>Get Directions</button>
          </div>
        </article>)}
      </div>
    </section>

    <section id='platforms' className='max-w-7xl mx-auto px-6 py-20'>
      <h3 className='title'>Digital Health Platforms</h3>
      <div className='grid md:grid-cols-3 gap-6 mt-8'>
        {platforms.map(p=><motion.article whileHover={{scale:1.02}} key={p.name} className='glass p-6'>
          <img src={p.logo} className='w-16 h-16 rounded-xl object-cover'/>
          <h4 className='mt-4 font-bold text-2xl'>{p.name}</h4><p className='text-slate-300 mt-2'>{p.desc}</p>
          <div className='mt-5 flex gap-3 flex-wrap'>
            <a className='btn-small' href={p.website} target='_blank'>{p.cta}</a>
            {p.app && <a className='btn-outline-small' href={p.app} target='_blank'>App Store</a>}
            {p.play && <a className='btn-outline-small' href={p.play} target='_blank'>Play Store</a>}
          </div>
        </motion.article>)}
      </div>
    </section>

    <section className='max-w-7xl mx-auto px-6 py-16'>
      <div className='glass p-8 md:p-12 text-center'>
        <h3 className='text-3xl md:text-5xl font-black'>Reimagine Healthcare with ASHA</h3>
        <p className='text-slate-300 mt-3'>From diagnosis to recovery, every care touchpoint unified in one premium ecosystem.</p>
        <a className='btn mt-8 inline-flex' href='#contact'>Start Your Care Journey</a>
      </div>
    </section>

    <footer id='contact' className='border-t border-cyan-400/20 py-12 px-6'>
      <div className='max-w-7xl mx-auto grid md:grid-cols-2 gap-8'>
        <div><h4 className='text-2xl font-bold'>ASHA Integrated Health Care</h4><p className='text-slate-300 mt-2'>Luxury digital healthcare ecosystem portal.</p></div>
        <div className='space-y-2 text-slate-300'>
          <p className='flex gap-2 items-center'><Mail size={16}/>contact@asha-health.com</p>
          <p className='flex gap-2 items-center'><Phone size={16}/>+251 900 000 000</p>
          <div className='flex gap-3 pt-2'><Instagram/><Linkedin/><Facebook/></div>
        </div>
      </div>
    </footer>

    <a href='https://wa.me/251900000000' className='fixed bottom-6 right-6 rounded-full p-4 bg-teal-400 text-slate-950 shadow-glow'><MessageCircle/></a>
  </div>
}

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
