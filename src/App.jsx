import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Routes, Route, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X, ArrowRight, Mail, Facebook } from 'lucide-react';
import { gsap } from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
import source from './sourceContent.json';
import { useMemo } from 'react';
import SEO from './components/SEO.jsx';
gsap.registerPlugin(ScrollTrigger);
const A = '/assets/'; const mantra = 'सर्वे भवन्तु सुखिनः। सर्वे सन्तु निरामयाः। सर्वे भद्राणि पश्यन्तु। मा कश्चित् दुःखभाग्भवेत्।';
const welcomeMessage = 'Established in 2017, S M Lok Kalyan India Foundation works towards the wellbeing and empowerment of underprivileged children, youth, women and families through education, healthcare, agriculture and grassroots development.';
const groups = [{ label: 'About Us', items: [['Our Journey', '/about/journey'], ['Mission & Vision', '/about/mission-vision'], ['Founder’s Message', '/about/founder'], ['Our Objectives', '/about/objectives']] }, { label: 'Our Work', items: [['Education & Literacy', '/work/education'], ['Healthcare & Family Welfare', '/work/health'], ['Agriculture & Farmers', '/work/agriculture'], ['Village Adoption & Development', '/work/villages']] }, { label: 'Explore', items: [['Our Initiatives', '/initiatives'], ['Photo Gallery', '/gallery'], ['Messages of Goodwill', '/goodwill']] }, { label: 'Achievements', items: [['Awards & Recognition', '/achievements']] }];
function Pic({ name, alt = '', className = '' }) { return <img src={A + name} alt={alt} className={className} loading="lazy" /> }
function Action({ to, children }) { return <Link className="action" to={to}>{children}<ArrowUpRight size={17} /></Link> }
function Header() {
  const [open, setOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState(null);
  const loc = useLocation();

  useEffect(() => {
    setOpen(false);
    setExpandedGroup(null);
  }, [loc]);

  return <>
    <div className="topline">
      <span>S M LOK KALYAN INDIA FOUNDATION · EST. 2017</span>
      <a href="https://www.facebook.com/profile.php?id=61572339694613" target="_blank" rel="noreferrer">FOLLOW OUR JOURNEY ↗</a>
    </div>
    <header className="header">
      <Link to="/" className="brand">
        <Pic name="official-logo.jpg" alt="S M Lok Kalyan India Foundation logo" />
        <span>S M LOK KALYAN<small>INDIA FOUNDATION</small></span>
      </Link>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'nav open' : 'nav'}>
        <NavLink end to="/">Home</NavLink>
        {groups.map((group, index) => {
          const isExpanded = expandedGroup === group.label;
          const submenuId = `nav-submenu-${index}`;

          return <div className={`navgroup${isExpanded ? ' expanded' : ''}`} key={group.label}>
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls={submenuId}
              onClick={() => setExpandedGroup(current => current === group.label ? null : group.label)}
            >
              {group.label}<ChevronDown size={14} />
            </button>
            <div className="submenu" id={submenuId}>
              {group.items.map(([name, path]) => <NavLink
                key={path}
                to={path}
                onClick={() => {
                  setExpandedGroup(null);
                  setOpen(false);
                }}
              >
                {name}
              </NavLink>)}
            </div>
          </div>;
        })}
        <NavLink className="nav-cta" to="/contact">Get Involved <ArrowUpRight size={15} /></NavLink>
      </nav>
    </header>
  </>;
}
function Footer() { return <footer className="footer"><div><span className="eyebrow">S M LOK KALYAN INDIA FOUNDATION</span><h2>For a kinder<br />tomorrow.</h2><p>{mantra}</p></div><div><h3>Explore</h3><Link to="/about/journey">Our Journey</Link><Link to="/about/founder">Founder’s Message</Link><Link to="/work/education">Our Work</Link><Link to="/gallery">Gallery</Link></div><div><h3>Connect</h3><a href="mailto:smlkindiafoundation@gmail.com">smlkindiafoundation@gmail.com</a><a target="_blank" rel="noreferrer" href="https://www.facebook.com/profile.php?id=61572339694613">Facebook ↗</a><Link to="/contact">Contact us</Link></div><small className="copyright">© {new Date().getFullYear()} S M Lok Kalyan India Foundation · Established 19 September 2017</small></footer> }
function Reveal() { const location = useLocation(); useEffect(() => { window.scrollTo(0, 0); const ctx = gsap.context(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; gsap.fromTo('.page-title h1,.page-title p,.home-circle>*', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .8, stagger: .11, ease: 'power2.out' }); gsap.utils.toArray('.animate-in').forEach(el => gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .85, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } })) }); return () => { ctx.revert(); ScrollTrigger.getAll().forEach(t => t.kill()) } }, [location.pathname]); return null }
function Title({ kicker, title, subtitle, className = '' }) { return <section className={`page-title ${className}`}><span className="eyebrow">{kicker}</span><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</section> }
const agricultureHeroSlides = ['KS-1.jpeg', 'KS-2.jpg', 'KS-3.jpg'];
const healthcareHeroSlides = ['healthcare-1.jpeg', 'healthcare-2.jpeg', 'healthcare-3.jpeg'];
const villageHeroSlides = ['village-1.jpg', 'village-2.jpg', 'village-3.jpg'];
function SlideshowTitle({ d, folder, images, className }) {
  const [activeSlide, setActiveSlide] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActiveSlide(index => (index + 1) % images.length), 3000);
    return () => window.clearInterval(timer);
  }, [images]);
  return <section className={`page-title ${className}`}>
    {images.map((image, index) => <div key={image} className={`title-slide${index === activeSlide ? ' is-active' : ''}`} style={{ backgroundImage: `url("${A}${folder}/${image}")` }} aria-hidden="true" />)}
    <span className="eyebrow">{d.tag}</span>
    <h1>{d.title.split(' & ')[0]}<br /><em>&amp; {d.title.split(' & ').slice(1).join(' & ')}</em></h1>
    <p>{d.desc}</p>
  </section>;
}
function SourceText({ name, from = 0 }) { return <div className="source-text" lang={['education', 'health'].includes(name) ? 'hi' : 'en'}>{(source[name] || []).slice(from).map((line, i) => <p key={i}>{line}</p>)}</div> }
const objectives = source.master.slice(3, 9); const moreObjectives = source.master.slice(10, 21);
const tickerSlogan = 'सर्वे भवन्तु सुखिनः। सर्वे सन्तु निरामयाः।';
const mantraGraphemes = typeof Intl.Segmenter === 'function'
  ? Array.from(new Intl.Segmenter('hi', { granularity: 'grapheme' }).segment(mantra), ({ segment }) => segment)
  : Array.from(mantra);

function PrayerTicker() {
  return <div className="prayer-ticker">
    <span className="prayer-ticker-label">OUR GUIDING PRAYER</span>
    <div className="prayer-ticker-window">
      <span className="visually-hidden">{tickerSlogan}</span>
      <div className="prayer-ticker-track" aria-hidden="true">
        {[0, 1, 2, 3].map(index => <span className="prayer-ticker-item" key={index}>{tickerSlogan}</span>)}
      </div>
    </div>
  </div>;
}

function AnimatedMantra() {
  const [isVisible, setIsVisible] = useState(false);
  const mantraRef = useRef(null);

  useEffect(() => {
    const element = mantraRef.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={mantraRef} className={`home-photo-prayer${isVisible ? ' is-visible' : ''}`}>
    <span className="eyebrow">OUR GUIDING PRAYER</span>
    <p className="animated-mantra-text" lang="hi">
      <span className="visually-hidden">{mantra}</span>
      <span className="animated-mantra-visual" aria-hidden="true">
        {mantraGraphemes.map((grapheme, index) => <span key={`${index}-${grapheme}`} style={{ animationDelay: `${index * 24}ms` }}>{grapheme}</span>)}
      </span>
    </p>
  </div>;
}

const homePhotos = [
  { file: 'mainpage-education.jpg', title: 'Supporting children through education', alt: 'Children and volunteers at an education support programme' },
  { file: 'mainpage-healthcare.jpg', title: 'Community health and awareness', alt: 'Community members attending a health awareness programme' },
  { file: 'mainpage-community.jpg', title: 'Helping families in need', alt: 'Families receiving support from the foundation' },
  { file: 'mainpage-solar.jpeg', title: 'Building sustainable communities', alt: 'Community members at a solar power installation' }
];

function HomePhotoSlideshow() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveSlide(index => (index + 1) % homePhotos.length);
    }, 1500);
    return () => window.clearInterval(timer);
  }, []);

  return <section className="home-photo-section animate-in">
    <div className="home-photo-heading">
      <span className="eyebrow">OUR WORK IN ACTION</span>
      <h2>Small acts. <em>Lasting change.</em></h2>
    </div>
    <div className="home-photo-stage" aria-label="Foundation programmes slideshow">
      {homePhotos.map((photo, index) => <figure
        className={`home-photo-slide${index === activeSlide ? ' is-active' : ''}`}
        key={photo.file}
        aria-hidden={index !== activeSlide}
      >
        <Pic name={`mainpagephoto/${photo.file}`} alt={photo.alt} />
        <figcaption>{photo.title}</figcaption>
      </figure>)}
      <AnimatedMantra />
      <span className="home-photo-count" aria-hidden="true">
        {String(activeSlide + 1).padStart(2, '0')} / {String(homePhotos.length).padStart(2, '0')}
      </span>
    </div>
    <div className="home-photo-controls" role="group" aria-label="Choose a programme photo">
      {homePhotos.map((photo, index) => <button
        key={photo.file}
        className={index === activeSlide ? 'is-active' : ''}
        type="button"
        aria-label={`Show photo: ${photo.title}`}
        aria-pressed={index === activeSlide}
        onClick={() => setActiveSlide(index)}
      />)}
    </div>
  </section>;
}

function Home() {
  return <>
    <PrayerTicker />
    <section className="hero">
      <Pic name="home-hero.png" alt="Illustration of community education, healthcare, agriculture and renewable energy" />
      <div className="home-circle">
        <span className="eyebrow">ESTABLISHED 19 SEPTEMBER 2017</span>
        <h1>Helping people<br />find their own<br /><em>way forward.</em></h1>
        <p>Education, health and opportunity. Working together for a more compassionate tomorrow.</p>
        <Action to="/about/journey">Discover our story</Action>
      </div>
    </section>
    <HomePhotoSlideshow />
    <section className="welcome animate-in">
      <span className="flower">✳</span>
      <span className="eyebrow">WELCOME TO OUR FOUNDATION</span>
      <h2>Compassion in action.<br /><em>Progress with purpose.</em></h2>
      <Action to="/about/journey">About the foundation</Action>
    </section>
    <div className="welcome-ribbon">
      <span className="visually-hidden">{welcomeMessage}</span>
      <div className="welcome-ribbon-track" aria-hidden="true">
        {[0, 1].map(index => <span className="welcome-ribbon-copy" key={index}>{welcomeMessage}</span>)}
      </div>
    </div>
    <section className="founder-home split animate-in">
      <div className="founder-copy">
        <span className="eyebrow">FROM THE FOUNDER'S DESK</span>
        <h2>Rooted in experience.<br /><em>Guided by service.</em></h2>
        <p>Ranjan Kumar's journey, his family's commitment to education, and a deeply personal experience with healthcare shaped the foundation's purpose.</p>
        <strong>Ranjan Kumar</strong>
        <span className="minor">Founder & President</span>
        <Action to="/about/founder">Read his full message</Action>
      </div>
      <div className="founder-photo"><Pic name="founder-message.jpg" alt="Ranjan Kumar, founder and president" /></div>
    </section>
    <section className="mission-home split animate-in">
      <div className="mission-visual">
        <Pic name="mainpagephoto/mainpage-education.jpg" alt="Children and volunteers at a foundation education programme" />
        <div className="round-image"><Pic name="mainpagephoto/mainpage-solar.jpeg" alt="Community solar power installation" /></div>
        <div className="year-label">EST.<strong>2017</strong></div>
      </div>
      <div className="mission-copy">
        <span className="eyebrow">WHAT GUIDES US</span>
        <h2>Our mission<br /><em>& vision.</em></h2>
        <h3>Our Vision</h3>
        <p>To act as a catalyst for sustainable change in the lives of underprivileged children, youth and women through a life-cycle approach to development.</p>
        <h3>Our Mission</h3>
        <p>To contribute positively to India's development by addressing healthcare, education and agricultural challenges faced by disadvantaged families.</p>
        <Action to="/about/mission-vision">Explore our complete mission & vision</Action>
      </div>
    </section>
    <section className="work-home">
      <div className="section-heading animate-in">
        <div><span className="eyebrow">OUR FOCUS</span><h2>Our work. <em>Our commitment.</em></h2></div>
        <Action to="/initiatives">Explore initiatives</Action>
      </div>
      <div className="work-grid">
        {[
          ['edu-1.jpg', 'Education & Literacy', '/work/education'],
          ['healthcare/healthcare-1.jpeg', 'Healthcare', '/work/health'],
          ['ngovillagephoto/village-1.jpg', 'Village Development', '/work/villages']
        ].map(([pic, title, path]) => <Link to={path} className="work-card animate-in" key={path}>
          <Pic name={pic} alt={title} />
          <div><h3>{title}</h3><ArrowUpRight /></div>
        </Link>)}
      </div>
    </section>
    <section className="gallery-home animate-in">
      <div className="section-heading">
        <div><span className="eyebrow">REAL MOMENTS</span><h2>A glimpse into <em>our journey.</em></h2></div>
        <Action to="/gallery">View gallery</Action>
      </div>
      <div className="gallery-grid">{['event-1.jpg', 'event-8.jpg', 'event-4.jpg', 'event-9.jpg'].map(file => <Pic key={file} name={file} alt="Foundation event photograph" />)}</div>
    </section>
    <section className="bottom-cta animate-in">
      <h2>Together, we can<br />make a difference.</h2>
      <Action to="/contact">Get in touch</Action>
    </section>
  </>;
}
function Journey() { return <><Title kicker="ABOUT US / OUR JOURNEY" title={<>A foundation built<br /><em>on purpose.</em></>} subtitle="Our beginning, our philosophy and the commitment behind our work." /><section className="article-split animate-in"><Pic name="event-7.jpg" alt="Original school and community photograph" /><div><span className="eyebrow">ESTABLISHED IN 2017</span><h2>Our story</h2><p>S M Lok Kalyan India Foundation was set up on 19 September 2017, guided by the Sanskrit prayer that wishes happiness, health and wellbeing for all.</p><p>The trust works for the upliftment of underprivileged people and for securing the rightful place of women in society through education and skills.</p><p>Its vision is grounded in enabling civil society to participate actively in comprehensive, sustainable change.</p></div></section><section className="document-section"><div className="document-intro"><span className="eyebrow">THE FOUNDATION'S WORDS</span><h2>About us &<br />our beginnings.</h2></div><SourceText name="master" from={21} /></section><section className="link-banner"><h2>Meet the person behind the foundation.</h2><Action to="/about/founder">Founder’s Message</Action></section></> }
function Mission() { return <><Title kicker="ABOUT US / MISSION & VISION" title={<>Our purpose.<br /><em>Our promise.</em></>} subtitle="The values and goals that guide S M Lok Kalyan India Foundation." /><section className="mission-detail split animate-in"><div className="mission-visual"><Pic name="event-5.jpg" alt="Original foundation programme" /><div className="round-image"><Pic name="event-7.jpg" alt="Foundation school programme" /></div></div><div><span className="eyebrow">OUR VISION</span><h2>Sustainable change, together.</h2><p>{source.master[24]}</p><p>{source.master[25]}</p><span className="eyebrow">OUR MISSION</span><h2>Empowerment through action.</h2><p>{source.master[26]}</p><p>{source.master[27]}</p></div></section><section className="mantra-feature"><span className="eyebrow">OUR GUIDING PRAYER</span><h2>{mantra}</h2><p>May all be happy, healthy and free from suffering.</p></section></> }
const founderMessageSections = [
  { title: 'Where the commitment began', point: 'Inspired by his village upbringing and his grandfather’s work as a teacher and social worker, Ranjan Kumar committed himself to community development.' },
  { title: 'A personal turning point', point: 'After a family loss linked to inadequate hospital care, he founded the organisation to support underserved families through healthcare, education and village development.' },
  { title: 'A collective path forward', point: 'He invites people and institutions to work together lawfully for the progress of society and the nation.' }
];
function Founder() {
  return <>
    <section className="page-title founder-message-layout animate-in">
      <figure className="founder-message-photo"><Pic name="founder-message.jpg" alt="Ranjan Kumar, Founder and President of S M Lok Kalyan India Foundation" /></figure>
      <div className="founder-message-copy">
        <span className="eyebrow">ABOUT US / FOUNDER'S MESSAGE</span>
        <h1>From the desk of<br /><em>Ranjan Kumar.</em></h1>
        <h2>A commitment shaped by service.</h2>
        <p>Drawing on his village upbringing, his grandfather’s work as a teacher and social worker, and a deeply personal family loss, Ranjan Kumar founded the organisation to support underserved families. His message calls for collective action in education, healthcare and village development, guided by law and the public interest.</p>
        <strong>Ranjan Kumar</strong>
        <span className="founder-message-role">Founder & President</span>
      </div>
    </section>
    <section className="founder-details-section">
      <div className="founder-details-heading">
        <span className="eyebrow">THE COMPLETE MESSAGE</span>
        <h2>In his own <em>words.</em></h2>
      </div>
      <div className="founder-details-grid">
        {founderMessageSections.map((section, index) => <article className="founder-detail-card" key={section.title}>
          <span className="founder-detail-number">{String(index + 1).padStart(2, '0')}</span>
          <h3>{section.title}</h3>
          <ul className="founder-detail-list"><li>{section.point}</li></ul>
        </article>)}
      </div>
    </section>
  </>;
}
function Objectives() { return <><Title kicker="ABOUT US / OBJECTIVES" title={<>Our objectives.<br /><em>Our commitments.</em></>} subtitle="The foundation's six high-priority objectives and its broader social welfare goals." /><section className="objective-section"><span className="eyebrow">SIX HIGH-PRIORITY OBJECTIVES</span><div className="objective-grid">{objectives.map((o, i) => <article className="objective animate-in" key={o}><span>{String(i + 1).padStart(2, '0')}</span><h3>{o}</h3></article>)}</div></section><section className="document-section"><div className="document-intro"><span className="eyebrow">THE COMPLETE MEMORANDUM</span><h2>Broader<br />objectives.</h2><p>All additional objectives are included as supplied. These are aims, not claims of completed projects.</p></div><div className="source-text">{moreObjectives.map((p, i) => <article key={i} className="objective-line"><span>{String(i + 1).padStart(2, '0')}</span><p>{p}</p></article>)}</div></section></> }
const workMeta = { education: { title: 'Education & literacy', tag: 'OUR WORK / EDUCATION', photo: 'edu-1.jpg', desc: 'Education, awareness, school enrollment and access to learning materials.' }, health: { title: 'Health & family welfare', tag: 'OUR WORK / HEALTHCARE', photo: 'event-3.jpg', desc: 'Health awareness, preventive care and support for underserved families.' }, agriculture: { title: 'Agriculture & farmers', tag: 'OUR WORK / AGRICULTURE', photo: 'event-6.jpg', desc: 'The documented seminar on doubling farmers’ income and agricultural development.' }, villages: { title: 'Village adoption & development', tag: 'OUR WORK / VILLAGE DEVELOPMENT', photo: 'event-7.jpg', desc: 'The foundation’s village adoption initiative and its stated development plans.' } };
const workSummaries = {
  education: {
    pairs: [
      { hi: <>शिक्षा केवल जानकारी नहीं, बल्कि <strong>ज्ञान, अनुभव और कौशल</strong> पाने का रास्ता है। एक शिक्षित समाज लोगों और पूरे देश के विकास में योगदान देता है।</>, en: <>Education is more than information: it builds <strong>knowledge, experience, and skills</strong>. An educated society contributes to the development of its people and the country.</> },
      { hi: <>आज भी कई वंचित परिवारों के बच्चे शिक्षा से दूर हैं। फाउंडेशन परिवारों को शिक्षा का महत्व समझाने और बच्चों को <strong>स्कूल में दाखिला</strong> दिलाने में मदद करता है।</>, en: <>Many children from underserved families still lack access to education. The foundation works to explain its importance to families and help children <strong>enroll in school</strong>.</> },
      { hi: <>बच्चों की पढ़ाई जारी रखने के लिए संस्था <strong>किताबें, बैग और यूनिफॉर्म</strong> जैसी सामग्री उपलब्ध कराने तथा शिक्षा-जागरूकता अभियान चलाने का प्रयास करती है।</>, en: <>To help children continue learning, the foundation works to provide essentials such as <strong>books, bags, and uniforms</strong>, and to run education-awareness activities.</> }
    ]
  },
  health: {
    pairs: [
      { hi: <>अच्छा स्वास्थ्य जीवन की खुशहाली का आधार है। फाउंडेशन वंचित इलाकों में <strong>स्वास्थ्य जागरूकता कार्यशालाएँ</strong> आयोजित कर स्वस्थ जीवनशैली अपनाने के लिए मार्गदर्शन देता है।</>, en: <>Good health is a foundation for wellbeing. In underserved areas, the foundation holds <strong>health-awareness workshops</strong> and offers guidance on adopting a healthy lifestyle.</> },
      { hi: <>स्वास्थ्य संबंधी जानकारी में <strong>रहन-सहन, खान-पान और बीमारी से बचाव</strong> पर ध्यान दिया जाता है, ताकि परिवार अपने स्वास्थ्य की बेहतर देखभाल कर सकें।</>, en: <>Health guidance covers <strong>daily habits, nutrition, and disease prevention</strong>, helping families make informed choices about their wellbeing.</> },
      { hi: <>योग्य डॉक्टरों और चिकित्सा दलों के साथ <strong>स्वास्थ्य शिविर</strong> लगाए जाते हैं। इनमें मातृ एवं बाल स्वास्थ्य और अन्य सामान्य स्वास्थ्य समस्याओं के लिए जाँच और देखभाल तक पहुँच बनाने का प्रयास किया जाता है।</>, en: <>The foundation organizes <strong>health camps</strong> with qualified doctors and medical teams. These aim to improve access to checkups and care for maternal and child health and other common health concerns.</> },
      { hi: <>आगे चलकर पिछड़े गाँवों और मोहल्लों में <strong>स्वास्थ्य केंद्र स्थापित करना</strong> भी संस्था की योजना में शामिल है।</>, en: <>The foundation also plans to establish <strong>health centres</strong> in underserved villages and neighbourhoods.</> }
    ]
  },
  agriculture: {
    pairs: [
      { hi: <>14 फरवरी 2019 को अम्हारा–हरचंडी पंचायत के किसानों के लिए <strong>किसानों की आय दोगुनी करने</strong> के विषय पर एक संगोष्ठी आयोजित की गई।</>, en: <>On 14 February 2019, a seminar for farmers in the Amhara-Harchandi panchayat focused on <strong>doubling farmers’ income</strong>.</> },
      { hi: <>कृषि विशेषज्ञों और प्रशिक्षकों ने किसानों के साथ <strong>खेती की चुनौतियों</strong> पर चर्चा की। उद्देश्य था स्थानीय समस्याओं को समझना और उनके समाधान के लिए मिलकर योजना बनाना।</>, en: <>Agricultural experts and trainers discussed <strong>farming challenges</strong> with local farmers. The goal was to understand local issues and plan solutions together.</> },
      { hi: <>संस्था <strong>आधुनिक और जैविक खेती</strong> को बढ़ावा देने, बेहतर फसल उत्पादन और स्थानीय बाजार तक उपज पहुँचाने पर काम करने का लक्ष्य रखती है।</>, en: <>The foundation aims to promote <strong>modern and organic farming</strong>, improve crop production, and help bring locally grown produce to markets.</> },
      { hi: <>किसानों के समूह बनाकर आर्थिक विकास को प्रोत्साहित करना और सरकारी तथा गैर-सरकारी सहयोग को जोड़ना भी इस पहल का हिस्सा है।</>, en: <>The initiative also seeks to encourage economic development through farmer groups and connect communities with government and non-government support.</> }
    ]
  },
  villages: {
    pairs: [
      { hi: <>फरवरी 2019 में फाउंडेशन ने बिहार की एक पंचायत के <strong>सात गाँवों को गोद लिया</strong> और स्थानीय लोगों के साथ विकास की योजनाओं पर काम शुरू किया।</>, en: <>In February 2019, the foundation adopted <strong>seven villages</strong> in a Bihar panchayat and began working with local residents on development plans.</> },
      { hi: <>स्थानीय जरूरतों के अनुसार प्राथमिकताओं में <strong>स्वच्छ पानी, शिक्षा, स्वास्थ्य सेवाएँ और स्वच्छता</strong> शामिल हैं। संस्था बेघर परिवारों के लिए आवास और गाँवों को स्वच्छ रखने के प्रयासों का भी उल्लेख करती है।</>, en: <>Priorities based on local needs include <strong>clean water, education, healthcare, and sanitation</strong>. The foundation also describes efforts related to housing for families without homes and cleaner villages.</> },
      { hi: <>स्थानीय युवाओं के सहयोग से <strong>वृक्षारोपण, जागरूकता और रोजगारोन्मुख प्रशिक्षण</strong> को बढ़ावा देने की योजना है।</>, en: <>With support from local young people, the programme aims to encourage <strong>tree planting, awareness activities, and livelihood-focused training</strong>.</> },
      { hi: <>गाँव के लोगों के साथ मिलकर बुनियादी समस्याओं की पहचान करना और परिवारों को <strong>सामाजिक व आर्थिक रूप से आत्मनिर्भर</strong> बनाने में सहयोग देना इस पहल का उद्देश्य है।</>, en: <>By identifying basic needs together with residents, the initiative aims to help families become more <strong>socially and economically self-reliant</strong>.</> }
    ]
  }
};
function WorkPage({ id }) {
  const d = workMeta[id];
  const featuredImages = id === 'agriculture'
    ? ['KS-3.jpg', 'KS-4.jfif', 'KS-6.jpg']
    : id === 'health'
      ? ['healthcare-4.jpeg', 'healthcare-5.jpeg', 'healthcare-6.jpeg']
      : id === 'villages'
        ? villageHeroSlides
        : ['edu-1.jpg', 'edu-2.jpg', 'edu-3.jpg'];
  const featuredAlt = id === 'agriculture' ? 'Agriculture and farmers programme' : id === 'health' ? 'Healthcare programme' : id === 'villages' ? 'Village development programme' : 'Education and literacy programme';
  const featuredPage = id === 'education' || id === 'agriculture' || id === 'health' || id === 'villages';
  return <>
    {id === 'agriculture'
      ? <SlideshowTitle d={d} folder="agriphoto" images={agricultureHeroSlides} className="agriculture-page-title" />
      : id === 'health'
        ? <SlideshowTitle d={d} folder="healthcare" images={healthcareHeroSlides} className="healthcare-page-title" />
        : id === 'villages'
          ? <SlideshowTitle d={d} folder="ngovillagephoto" images={villageHeroSlides} className="village-page-title" />
      : <Title kicker={d.tag} title={<>{d.title.split(' & ')[0]}<br /><em>{d.title.includes(' & ') ? '& ' + d.title.split(' & ').slice(1).join(' & ') : ''}</em></>} subtitle={d.desc} className={id === 'education' ? 'education-page-title' : ''} />}
    {featuredPage
      ? <section className={`education-detail animate-in${id === 'agriculture' ? ' agriculture-detail' : id === 'health' ? ' healthcare-detail' : id === 'villages' ? ' village-detail' : ''}`}>
          <div className="education-gallery">
            {featuredImages.map((image, index) => <figure key={image}><Pic name={id === 'agriculture' ? `agriphoto/${image}` : id === 'health' ? `healthcare/${image}` : id === 'villages' ? `ngovillagephoto/${image}` : image} alt={`${featuredAlt} ${index + 1}`} /></figure>)}
          </div>
          <div className="education-summary">
            <div className="education-summary-heading"><span className="eyebrow">AT A GLANCE</span><h2>In brief.</h2></div>
            <div className="work-summary">{workSummaries[id].pairs.map((pair, i) => <article className="summary-pair" key={i}><p lang="hi">{pair.hi}</p><p lang="en">{pair.en}</p></article>)}</div>
          </div>
        </section>
      : <>
          <section className={`article-split animate-in${id === 'health' ? ' health-article' : ''}`}><Pic name={d.photo} alt="Original foundation programme photograph" /><div><span className="eyebrow">THE FOUNDATION'S INITIATIVE</span><h2>{d.title}</h2><Action to="/gallery">Explore related photographs</Action></div></section>
          <section className="document-section"><div className="document-intro"><span className="eyebrow">AT A GLANCE</span><h2>In brief.</h2></div><div className="work-summary">{workSummaries[id].pairs.map((pair, i) => <article className="summary-pair" key={i}><p lang="hi">{pair.hi}</p><p lang="en">{pair.en}</p></article>)}</div></section>
        </>}
    <section className="link-banner"><h2>Explore more of the foundation's initiatives.</h2><Action to="/initiatives">All initiatives</Action></section>
  </>;
}
function Initiatives() { return <><Title kicker="OUR WORK" title={<>Initiatives that<br /><em>make a difference.</em></>} subtitle="Explore the foundation's documented activities and objectives in detail." /><section className="initiative-list">{Object.entries(workMeta).map(([key, d], i) => <Link to={'/work/' + key} key={key} className="initiative-row animate-in"><span>0{i + 1}</span><Pic name={d.photo} alt={d.title} /><div><h2>{d.title}</h2><p>{d.desc}</p></div><ArrowUpRight /></Link>)}</section></> }
function Gallery() { return <><Title kicker="OUR GALLERY" title={<>Moments that<br /><em>matter.</em></>} subtitle="Original photographs supplied by S M Lok Kalyan India Foundation." /><section className="full-gallery">{Array.from({ length: 9 }, (_, i) => <figure key={i} className="animate-in"><Pic name={`event-${i + 1}.jpg`} alt={`Foundation programme photograph ${i + 1}`} /><figcaption>Foundation programme · Photograph {String(i + 1).padStart(2, '0')}</figcaption></figure>)}</section></> }
const letterNames = ['Prof. Jagdish Mukhi', 'Ashwini Kumar Choubey', 'Radha Mohan Singh', 'Vijay Goel', 'Rajiv Pratap Rudy'];
function Goodwill() { return <><Title kicker="MESSAGES OF GOODWILL" title={<>Words of<br /><em>encouragement.</em></>} subtitle="Historical correspondence received by the foundation, presented as original letter images." /><section className="letters">{letterNames.map((n, i) => <article key={n} className="letter animate-in"><a href={A + `letter-${i + 1}.jpg`} target="_blank" rel="noreferrer"><Pic name={`letter-${i + 1}.jpg`} alt={`Historical letter from ${n}`} /></a><div><span className="eyebrow">HISTORICAL CORRESPONDENCE</span><h2>{n}</h2><p>Original scanned letter of goodwill. Historical positions and statements should be interpreted in their original context, not as current endorsements.</p><a href={A + `letter-${i + 1}.jpg`} target="_blank" rel="noreferrer">View original letter image ↗</a></div></article>)}</section></> }
const achievementImages = [
  { file: 'award-01.jpg', caption: 'South Delhi Municipal Corporation appreciation' },
  { file: 'award-02.jpg', caption: 'Human Care Medical Charitable Trust appreciation' },
  { file: 'award-03.jpg', caption: 'Manipal Hospital appreciation for a blood donation camp' },
  { file: 'award-04.jpg', caption: 'Recognition from Manipal Hospital' },
  { file: 'award-05.jpg', caption: 'Aakash Healthcare certificate of appreciation' },
  { file: 'award-06.jpg', caption: 'Aakash Healthcare recognition for community health activities' },
  { file: 'award-07.jpg', caption: 'Aakash Hospital appreciation for community camps' },
  { file: 'award-08.jpg', caption: 'MCD Primary School appreciation' },
  { file: 'award-09.jpg', caption: 'PBRI appreciation' },
  { file: 'award-10.jpg', caption: 'MSME recognition' },
  { file: 'award-11.jpg', caption: 'Appreciation for community work at SBV Janta Flats, Hastal' },
  { file: 'award-12.jpg', caption: 'MCD recognition for school community support' }
];
function Achievements() {
  const [selectedImage, setSelectedImage] = useState(null);
  useEffect(() => {
    if (selectedImage === null) return;
    const previousOverflow = document.body.style.overflow;
    function handleKeyDown(event) {
      if (event.key === 'Escape') setSelectedImage(null);
    }
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedImage]);
  const selected = selectedImage === null ? null : achievementImages[selectedImage];
  return <>
    <Title kicker="OUR ACHIEVEMENTS" title={<>Recognising service.<br /><em>Celebrating impact.</em></>} subtitle="For their dedicated service to the community, Mr Ranjan Jha and his team have received awards and appreciation from the Municipal Corporation of Delhi (MCD), hospitals and other institutions." />
    <section className="achievement-gallery" aria-label="Awards and recognition">
      {achievementImages.map((image, index) => <button type="button" className="achievement-card" key={image.file} onClick={() => setSelectedImage(index)} aria-label={`View ${image.caption}`}>
        <span className="achievement-image"><img src={`${A}award/${image.file}`} alt={image.caption} loading="lazy" /></span>
        <span className="achievement-caption">{image.caption}</span>
        <span className="achievement-view">View image <ArrowUpRight size={15} /></span>
      </button>)}
    </section>
    {selected && <div className="achievement-lightbox" role="dialog" aria-modal="true" aria-label={selected.caption} onClick={event => { if (event.target === event.currentTarget) setSelectedImage(null) }}>
      <button type="button" className="achievement-close" onClick={() => setSelectedImage(null)} aria-label="Close image viewer"><X size={24} /></button>
      <img src={`${A}award/${selected.file}`} alt={selected.caption} />
      <p>{selected.caption}</p>
    </div>}
  </>;
}
function Contact() { const [v, setV] = useState({ name: '', email: '', subject: '', message: '' }); function submit(e) { e.preventDefault(); const params = new URLSearchParams({ view: 'cm', fs: '1', to: 'smlkindiafoundation@gmail.com', su: v.subject, body: `Name: ${v.name}\nEmail: ${v.email}\n\n${v.message}` }); window.location.href = `https://mail.google.com/mail/?${params.toString()}` }; return <><Title kicker="GET IN TOUCH" title={<>Let's make a<br /><em>difference together.</em></>} subtitle="Connect with S M Lok Kalyan India Foundation." /><section className="contact-layout"><div><span className="eyebrow">CONTACT THE FOUNDATION</span><h2>We'd love to<br />hear from you.</h2><p>For enquiries, collaboration and support, contact us by email or through our official Facebook page.</p><a href="mailto:smlkindiafoundation@gmail.com"><Mail size={19} /> smlkindiafoundation@gmail.com</a><a target="_blank" rel="noreferrer" href="https://www.facebook.com/profile.php?id=61572339694613"><Facebook size={19} /> Follow on Facebook</a></div><form onSubmit={submit}><h3>Send an enquiry</h3>{[['name', 'Your name'], ['email', 'Email address'], ['subject', 'Subject']].map(([key, label]) => <label key={key}>{label}<input required type={key === 'email' ? 'email' : 'text'} value={v[key]} onChange={e => setV({ ...v, [key]: e.target.value })} /></label>)}<label>Your message<textarea required rows={5} value={v.message} onChange={e => setV({ ...v, message: e.target.value })} /></label><button type="submit">Open email draft <ArrowRight size={18} /></button><p className="form-note">This opens Gmail with your enquiry details ready to review. It does not send the message directly.</p></form></section></> }
function NotFound() { return <><Title kicker="PAGE NOT FOUND" title="We couldn't find that page." /><section className="link-banner"><Action to="/">Back to homepage</Action></section></> }

const seoPages = {
  '/': {
    title: 'Official Website',
    description: 'S M Lok Kalyan India Foundation is a charitable organisation established in 2017, working towards education, healthcare, agriculture, women empowerment and community development.'
  },
  '/about/journey': {
    title: 'Our Journey',
    description: 'Learn about the history, values and journey of S M Lok Kalyan India Foundation, established on 19 September 2017 to support community welfare in India.'
  },
  '/about/mission-vision': {
    title: 'Our Mission and Vision',
    description: 'Explore the mission and vision of S M Lok Kalyan India Foundation, promoting education, healthcare, sustainable development and community empowerment.'
  },
  '/about/founder': {
    title: 'Founder Ranjan Kumar',
    description: 'Read the message of Ranjan Kumar, founder and president of S M Lok Kalyan India Foundation, and discover the personal journey behind the foundation.'
  },
  '/about/objectives': {
    title: 'Our Objectives',
    description: 'Discover the objectives of S M Lok Kalyan India Foundation, including education, healthcare, modern agriculture, village development and women empowerment.'
  },
  '/achievements': {
    title: 'Achievements and Recognition',
    description: 'View certificates and appreciation recognising Mr Ranjan Jha and the team’s community service.'
  },
  '/initiatives': {
    title: 'Our Initiatives',
    description: 'Explore the education, healthcare, agriculture and village development initiatives of S M Lok Kalyan India Foundation.'
  },
  '/work/education': {
    title: 'Education and Literacy',
    description: 'Learn about the education initiatives of S M Lok Kalyan India Foundation, including school enrollment awareness and support for underprivileged children.'
  },
  '/work/health': {
    title: 'Healthcare and Family Welfare',
    description: 'Explore healthcare awareness, preventive care and family welfare initiatives supported by S M Lok Kalyan India Foundation.'
  },
  '/work/agriculture': {
    title: 'Agriculture and Farmers Welfare',
    description: 'Discover the agricultural initiatives of S M Lok Kalyan India Foundation, including its 2019 seminar on doubling farmers income.'
  },
  '/work/villages': {
    title: 'Village Adoption and Development',
    description: 'Learn about the village adoption initiative of S M Lok Kalyan India Foundation and its goals for education, healthcare, sanitation and rural development.'
  },
  '/gallery': {
    title: 'Photo Gallery',
    description: 'Explore photographs of community programmes, educational activities and events organised by S M Lok Kalyan India Foundation.'
  },
  '/goodwill': {
    title: 'Messages of Goodwill',
    description: 'Read historical messages of goodwill and correspondence received by S M Lok Kalyan India Foundation.'
  },
  '/contact': {
    title: 'Contact Us',
    description: 'Contact S M Lok Kalyan India Foundation for enquiries, collaboration and opportunities to support education, healthcare and community welfare.'
  }
};


function PageSEO() {
  const location = useLocation();

  const page = seoPages[location.pathname];

  if (!page) {
    return (
      <SEO
        title="Page Not Found"
        description="The requested page could not be found."
        path={location.pathname}
        noIndex
      />
    );
  }

  return (
    <SEO
      title={page.title}
      description={page.description}
      path={location.pathname}
    />
  );
}




export default function App() {
  return (
    <>
      <PageSEO />

      <Header />
      <Reveal />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about/journey" element={<Journey />} />
          <Route path="/about/mission-vision" element={<Mission />} />
          <Route path="/about/founder" element={<Founder />} />
          <Route path="/about/objectives" element={<Objectives />} />

          <Route path="/achievements" element={<Achievements />} />
          <Route path="/initiatives" element={<Initiatives />} />

          {Object.keys(workMeta).map((id) => (
            <Route
              key={id}
              path={`/work/${id}`}
              element={<WorkPage id={id} />}
            />
          ))}

          <Route path="/gallery" element={<Gallery />} />
          <Route path="/goodwill" element={<Goodwill />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
