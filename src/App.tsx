import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  CalendarDays,
  CarFront,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Droplets,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
  Wrench,
} from 'lucide-react';

const photos = {
  hero: 'https://images.pexels.com/photos/261985/pexels-photo-261985.jpeg?auto=compress&cs=tinysrgb&w=1800',
  wash: 'https://images.pexels.com/photos/14231678/pexels-photo-14231678.jpeg?auto=compress&cs=tinysrgb&w=1200',
  interior: 'https://images.pexels.com/photos/12959473/pexels-photo-12959473.jpeg?auto=compress&cs=tinysrgb&w=1200',
  detail: 'https://images.pexels.com/photos/6873103/pexels-photo-6873103.jpeg?auto=compress&cs=tinysrgb&w=1200',
  silver: 'https://images.pexels.com/photos/18339944/pexels-photo-18339944.jpeg?auto=compress&cs=tinysrgb&w=1200',
  road: 'https://images.pexels.com/photos/18059861/pexels-photo-18059861.jpeg?auto=compress&cs=tinysrgb&w=1200',
  studio: 'https://images.pexels.com/photos/27968210/pexels-photo-27968210.jpeg?auto=compress&cs=tinysrgb&w=1200',
  wheel: 'https://images.pexels.com/photos/14231678/pexels-photo-14231678.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

type Page = 'home' | 'about' | 'services' | 'gallery' | 'areas' | 'contact' | 'privacy';
type GalleryCategory = 'All' | 'Exterior' | 'Interior' | 'Detailing';

const serviceItems = [
  { title: 'Car Wash', eyebrow: '01 / Exterior', description: 'A thoughtful clean for the surfaces that meet every road, every day.', image: photos.wash, icon: Droplets },
  { title: 'Detailing', eyebrow: '02 / Finish', description: 'Careful interior and exterior attention that brings back the feeling of a fresh vehicle.', image: photos.detail, icon: Sparkles },
  { title: 'Automotive Service', eyebrow: '03 / Care', description: 'Dependable vehicle care support focused on keeping your drive feeling ready.', image: photos.studio, icon: Wrench },
  { title: 'Vehicle Care', eyebrow: '04 / Routine', description: 'Simple, consistent care to help maintain a clean and considered presentation.', image: photos.silver, icon: CarFront },
  { title: 'Appearance Enhancement', eyebrow: '05 / Presence', description: 'Appearance-focused care for a finish that feels as good as it looks.', image: photos.road, icon: Award },
  { title: 'Vehicle Protection', eyebrow: '06 / Preserve', description: 'Practical solutions focused on helping your vehicle’s appearance stay at its best.', image: photos.wheel, icon: ShieldCheck },
];

const galleryItems = [
  { title: 'Midnight finish', category: 'Exterior' as GalleryCategory, image: photos.hero },
  { title: 'Clean cockpit', category: 'Interior' as GalleryCategory, image: photos.interior },
  { title: 'Care in motion', category: 'Detailing' as GalleryCategory, image: photos.detail },
  { title: 'Silver silhouette', category: 'Exterior' as GalleryCategory, image: photos.silver },
  { title: 'The finishing touch', category: 'Detailing' as GalleryCategory, image: photos.wheel },
  { title: 'Ready for the road', category: 'Exterior' as GalleryCategory, image: photos.road },
  { title: 'Precision inside', category: 'Interior' as GalleryCategory, image: photos.interior },
  { title: 'Studio presence', category: 'Exterior' as GalleryCategory, image: photos.studio },
];

const faqs = [
  { question: 'Where is Heef Auto Spa located?', answer: 'We are located at 2275 East Pender, Vancouver, BC, Canada, V5G 3E8, and serve vehicle owners across Vancouver and Burnaby.' },
  { question: 'How do I request an appointment?', answer: 'Use the contact form to send your vehicle details and preferred date, or call +1 778-847-5752 directly.' },
  { question: 'What kind of vehicle care do you offer?', answer: 'Our services cover car washing, detailing, automotive service, vehicle care, appearance enhancement, and vehicle protection.' },
  { question: 'Can I ask about a service before booking?', answer: 'Yes. Call or email us with your questions and the vehicle details that will help us understand what you need.' },
];

function getPage(): Page {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const page = path.slice(1) as Page;
  return ['about', 'services', 'gallery', 'areas', 'contact', 'privacy'].includes(page) ? page : 'home';
}

function App() {
  const [page, setPage] = useState<Page>(getPage());
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1800);
    const onPopState = () => setPage(getPage());
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('popstate', onPopState);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.body.classList.toggle('menu-open', menuOpen);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('scroll', onScroll);
      document.body.classList.remove('menu-open');
    };
  }, [menuOpen]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = document.querySelectorAll('.page-main section:not(.hero):not(.page-hero), .site-footer');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    elements.forEach((element) => {
      element.classList.add('reveal');
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [page]);

  const navigate = (nextPage: Page) => {
    const path = nextPage === 'home' ? '/' : `/${nextPage}`;
    window.history.pushState({}, '', path);
    setPage(nextPage);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      {isLoading && <PageLoader />}
      <Header page={page} navigate={navigate} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main className="page-main" key={page}>
        {page === 'home' && <Home navigate={navigate} />}
        {page === 'about' && <About navigate={navigate} />}
        {page === 'services' && <Services navigate={navigate} />}
        {page === 'gallery' && <Gallery navigate={navigate} />}
        {page === 'areas' && <Areas navigate={navigate} />}
        {page === 'contact' && <Contact />}
        {page === 'privacy' && <Privacy navigate={navigate} />}
      </main>
      {page !== 'privacy' && <Footer navigate={navigate} />}
      {showTop && <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUpRight size={18} /></button>}
    </div>
  );
}

function PageLoader() {
  return <div className="loader" role="status" aria-label="Loading Heef Auto Spa">
    <div className="loader-content">
      <div className="loader-mark"><img src="/logo.svg" alt="Heef Auto Spa" /></div>
      <div className="loader-status"><span>HEEF AUTO SPA</span><span>PREPARING YOUR DRIVE</span></div>
      <div className="loader-line"><span /></div>
    </div>
    <span className="loader-location">VANCOUVER · BC</span>
  </div>;
}

function Header({ page, navigate, menuOpen, setMenuOpen }: { page: Page; navigate: (page: Page) => void; menuOpen: boolean; setMenuOpen: (open: boolean) => void }) {
  const links: { label: string; page: Page }[] = [
    { label: 'About Us', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Service Areas', page: 'areas' },
    { label: 'Contact', page: 'contact' },
  ];
  return <header className="site-header">
    <button className="brand" onClick={() => navigate('home')} aria-label="Heef Auto Spa home"><img src="/logo.svg" alt="Heef Auto Spa" /></button>
    <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Primary navigation">
      <button className={page === 'home' ? 'active' : ''} onClick={() => navigate('home')}>Home</button>
      {links.map((link) => <button key={link.page} className={page === link.page ? 'active' : ''} onClick={() => navigate(link.page)}>{link.label}</button>)}
      <button className="nav-book" onClick={() => navigate('contact')}><CalendarDays size={15} /> Book Now</button>
    </nav>
    <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
  </header>;
}

function SectionIntro({ eyebrow, title, description, light = false }: { eyebrow: string; title: string; description?: string; light?: boolean }) {
  return <div className={light ? 'section-intro light' : 'section-intro'}><span className="eyebrow"><i /> {eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

function Button({ children, onClick, secondary = false }: { children: React.ReactNode; onClick?: () => void; secondary?: boolean }) {
  return <button className={secondary ? 'button button-secondary' : 'button'} onClick={onClick}>{children}<ArrowRight size={16} /></button>;
}

function Home({ navigate }: { navigate: (page: Page) => void }) {
  return <>
    <section className="hero" style={{ backgroundImage: `linear-gradient(180deg, rgba(8,9,10,.65) 0%, rgba(8,9,10,.12) 60%, rgba(8,9,10,.34) 100%), url(https://cdn.builder.io/api/v1/image/assets%2F310454300a8b4346a8cf99b686eb1233%2F72347fbc8f0e49fe8d0aaf26f4c0772e?format=webp&width=800&height=1200)` }}>
      <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
      <div className="hero-content"><span className="eyebrow"><i /> Vancouver · Burnaby · British Columbia</span><h1>Shine beyond<br /><em>the drive.</em></h1><p>Premium vehicle care for the moments between the miles. Thoughtful service, a considered finish, and a fresh feeling every time.</p><div className="hero-actions"><Button onClick={() => navigate('contact')}>Book your service</Button><button className="text-link" onClick={() => navigate('services')}>Explore services <ArrowDown size={16} /></button></div><a className="hero-phone" href="tel:+17788475752"><span><Phone size={16} /></span> +1 778 847 5752</a></div>
      <div className="hero-meta"><span>HEEF AUTO SPA</span><span>EST. 2024</span><span>01 — 06</span></div>
      <button className="hero-scroll" onClick={() => document.getElementById('services-preview')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Scroll to services"><ArrowDown size={18} /></button>
    </section>
    <section className="intro-strip"><div><span className="eyebrow"><i /> The HEEF standard</span><h2>Care that makes<br /><em>every arrival count.</em></h2></div><p>Heef Auto Spa is a Vancouver and Burnaby automotive care studio for clean lines, clear details, and vehicles that feel ready for whatever comes next.</p><div className="intro-stamp"><Sparkles size={19} /><span>More than clean.<br /><strong>Considered.</strong></span></div></section>
    <FeaturedServices navigate={navigate} />
    <section className="feature-section"><div className="feature-image" style={{ backgroundImage: `url(${photos.interior})` }}><span>02 / Inside the experience</span></div><div className="feature-copy"><span className="eyebrow"><i /> Detail, in every sense</span><h2>The small things make the biggest impression.</h2><p>We believe vehicle care is about more than a clean exterior. It is the calm of a clear interior, the confidence of a cared-for finish, and the feeling of stepping into a vehicle that is ready for the road.</p><ul className="check-list"><li><Check size={15} /> Attention to detail</li><li><Check size={15} /> Professional automotive care</li><li><Check size={15} /> A focus on vehicle appearance</li></ul><Button onClick={() => navigate('about')}>Our approach</Button></div></section>
    <section className="statement-section"><span className="eyebrow"><i /> Why Heef</span><h2>Made for the way<br /><em>you move.</em></h2><div className="statement-numbers"><div><strong>01</strong><span>Personal care</span></div><div><strong>02</strong><span>Local service</span></div><div><strong>03</strong><span>Clear communication</span></div></div></section>
    <BeforeAfter />
    <section className="dark-cta" style={{ backgroundImage: `linear-gradient(90deg, rgba(10,11,12,.88), rgba(10,11,12,.4)), url(${photos.road})` }}><span className="eyebrow"><i /> Start with a conversation</span><h2>Ready to give your<br /><em>vehicle a fresh look?</em></h2><p>Tell us what you drive and what you have in mind.</p><Button onClick={() => navigate('contact')}>Get in touch</Button></section>
    <FaqSection />
  </>;
}

function FeaturedServices({ navigate }: { navigate: (page: Page) => void }) {
  const [selected, setSelected] = useState(0);
  const service = serviceItems[selected];
  const changeService = (direction: number) => setSelected((selected + direction + serviceItems.length) % serviceItems.length);
  return <section className="services-preview content-section" id="services-preview">
    <div className="featured-heading"><SectionIntro eyebrow="What we do" title="A better kind of vehicle care." description="From the first rinse to the final finish, our services are shaped around the way you want your vehicle to look and feel." /><Button onClick={() => navigate('services')}>View all services</Button></div>
    <div className="service-tabs" aria-label="Featured services">{serviceItems.map((item, index) => <button key={item.title} className={selected === index ? 'selected' : ''} onClick={() => setSelected(index)} aria-pressed={selected === index}>{item.title}</button>)}</div>
    <div className="featured-service" key={service.title}>
      <div className="featured-image" style={{ backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.02), rgba(0,0,0,.35)), url(${service.image})` }} />
      <div className="featured-watermark">HEEF</div>
      <button className="featured-arrow previous" onClick={() => changeService(-1)} aria-label="Previous service"><ChevronLeft size={18} /></button>
      <button className="featured-arrow next" onClick={() => changeService(1)} aria-label="Next service"><ChevronRight size={18} /></button>
      <div className="featured-caption"><div><span className="card-eyebrow">{service.eyebrow}</span><h3>{service.title}</h3></div><p>{service.description}</p><button className="featured-link" onClick={() => navigate('services')}>Discover the service <ArrowUpRight size={16} /></button></div>
    </div>
  </section>;
}

function BeforeAfter() {
  const [position, setPosition] = useState(52);
  return <section className="comparison content-section"><SectionIntro eyebrow="The finished feeling" title="See the difference in the details." description="A considered finish changes the way a vehicle meets the world. Slide across to explore the transformation." /><div className="comparison-stage"><img src={photos.hero} alt="Polished vehicle exterior" /><div className="comparison-after" style={{ width: `${position}%` }}><img src={photos.wash} alt="Vehicle during care" /></div><div className="comparison-divider" style={{ left: `${position}%` }}><span /></div><input aria-label="Before and after comparison" type="range" min="10" max="90" value={position} onChange={(event) => setPosition(Number(event.target.value))} /></div><div className="comparison-labels"><span>Before</span><span>After</span></div></section>;
}

function About({ navigate }: { navigate: (page: Page) => void }) {
  return <><PageHero eyebrow="The story behind the shine" title={<>About <em>Heef Auto Spa</em></>} description="Vehicle care, considered from the first conversation to the final walk-around." image={photos.studio} /><section className="editorial content-section"><div className="editorial-lead"><span className="eyebrow"><i /> A local point of view</span><h2>Keep your vehicle feeling like <em>your vehicle.</em></h2></div><div className="editorial-copy"><p>Heef Auto Spa is focused on helping vehicle owners maintain clean, attractive, and well-cared-for vehicles across Vancouver and Burnaby, British Columbia.</p><p>With services covering car washing, detailing, automotive service, appearance enhancement, and vehicle protection, our goal is to make vehicle care simple, clear, and convenient.</p><Button onClick={() => navigate('services')}>Explore our services</Button></div></section><section className="approach-section content-section"><SectionIntro eyebrow="Our approach" title="Good care starts with good attention." /><div className="approach-grid"><ApproachCard number="01" title="Quality vehicle care" text="We keep the focus on the details that make a real difference to the way your vehicle looks and feels." icon={<ShieldCheck />} /><ApproachCard number="02" title="Attention to detail" text="From visible surfaces to the parts you interact with every day, every touchpoint deserves care." icon={<Sparkles />} /><ApproachCard number="03" title="Customer-focused service" text="Clear communication and a straightforward experience, so you know what comes next." icon={<CircleHelp />} /></div></section><section className="split-banner"><div><span className="eyebrow"><i /> Wherever you are headed</span><h2>Your vehicle has a story.<br /><em>Keep it looking the part.</em></h2></div><div className="split-banner-image" style={{ backgroundImage: `url(${photos.silver})` }} /></section><FaqSection /></>;
}

function ApproachCard({ number, title, text, icon }: { number: string; title: string; text: string; icon: React.ReactNode }) {
  return <article className="approach-card"><div className="approach-icon">{icon}</div><span>{number}</span><h3>{title}</h3><p>{text}</p></article>;
}

function PageHero({ eyebrow, title, description, image }: { eyebrow: string; title: React.ReactNode; description: string; image: string }) {
  return <section className="page-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(10,11,12,.88), rgba(10,11,12,.45)), url(${image})` }}><div className="page-hero-content"><span className="eyebrow"><i /> {eyebrow}</span><h1>{title}</h1><p>{description}</p></div><span className="page-hero-index">HEEF / 2024</span></section>;
}

function Services({ navigate }: { navigate: (page: Page) => void }) {
  return <><PageHero eyebrow="The service menu" title={<>Care for every<br /><em>kind of journey.</em></>} description="Clear, capable automotive care for a vehicle that deserves to be looked after." image={photos.wash} /><section className="service-list content-section"><div className="service-list-intro"><SectionIntro eyebrow="Our services" title="Start where your vehicle needs it most." description="Every service is shaped around appearance, care, and the everyday experience of your vehicle. Get in touch to talk through what is right for you." /><Button onClick={() => navigate('contact')}>Request an appointment</Button></div><div className="service-detail-stack">{serviceItems.map((service, index) => <article className="service-detail" key={service.title}><div className="service-detail-number">0{index + 1}</div><div className="service-detail-image"><img src={service.image} alt={`${service.title} service`} loading="lazy" /></div><div className="service-detail-copy"><span className="card-eyebrow">{service.eyebrow}</span><h2>{service.title}</h2><p>{service.description} Our team takes a thoughtful approach to the areas that shape your vehicle’s appearance and your experience behind the wheel.</p><div className="benefit-row"><span><Check size={14} /> Considered care</span><span><Check size={14} /> Clear next steps</span></div><button className="card-link" onClick={() => navigate('contact')}>Ask about this service <ArrowUpRight size={15} /></button></div></article>)}</div></section><section className="dark-cta compact"><span className="eyebrow"><i /> Not sure where to begin?</span><h2>We can start with<br /><em>what you notice.</em></h2><Button onClick={() => navigate('contact')}>Talk to Heef</Button></section><FaqSection /></>;
}

function Gallery({ navigate }: { navigate: (page: Page) => void }) {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [selected, setSelected] = useState<number | null>(null);
  const filtered = useMemo(() => filter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === filter), [filter]);
  return <><PageHero eyebrow="Our work" title={<>Details worth<br /><em>looking twice at.</em></>} description="A look at the surfaces, spaces, and finishes that define thoughtful vehicle care." image={photos.interior} /><section className="gallery-section content-section"><div className="gallery-header"><SectionIntro eyebrow="The gallery" title="A clean finish speaks for itself." /><div className="filter-list">{(['All', 'Exterior', 'Interior', 'Detailing'] as GalleryCategory[]).map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div></div><div className="gallery-grid">{filtered.map((item, index) => <button className={`gallery-item gallery-${index % 4}`} key={item.title} onClick={() => setSelected(galleryItems.indexOf(item))}><img src={item.image} alt={item.title} loading="lazy" /><span className="gallery-overlay"><small>{item.category}</small><strong>{item.title}</strong><ArrowUpRight size={18} /></span></button>)}</div></section><section className="gallery-note"><span className="eyebrow"><i /> Have a vehicle in mind?</span><h2>Let’s make the next<br /><em>detail yours.</em></h2><Button onClick={() => navigate('contact')}>Book your service</Button></section>{selected !== null && <Lightbox index={selected} setIndex={setSelected} />}</>;
}

function Lightbox({ index, setIndex }: { index: number; setIndex: (index: number | null) => void }) {
  const item = galleryItems[index];
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery preview" onClick={() => setIndex(null)}><div className="lightbox-inner" onClick={(event) => event.stopPropagation()}><button className="lightbox-close" onClick={() => setIndex(null)} aria-label="Close preview"><X /></button><img src={item.image} alt={item.title} /><div className="lightbox-caption"><span>{item.category}</span><strong>{item.title}</strong></div><button className="lightbox-prev" onClick={() => setIndex((index - 1 + galleryItems.length) % galleryItems.length)} aria-label="Previous image"><ChevronLeft /></button><button className="lightbox-next" onClick={() => setIndex((index + 1) % galleryItems.length)} aria-label="Next image"><ChevronRight /></button></div></div>;
}

function Areas({ navigate }: { navigate: (page: Page) => void }) {
  return <><PageHero eyebrow="Close to the road" title={<>Automotive care in<br /><em>Vancouver & Burnaby.</em></>} description="A local studio for vehicle owners who care about how their drive looks, feels, and arrives." image={photos.road} /><section className="area-intro content-section"><SectionIntro eyebrow="Where we serve" title="Good care, close to home." description="Heef Auto Spa serves vehicle owners in Vancouver and Burnaby, British Columbia. Get in touch to learn more about available automotive care services and arrange your visit." /><div className="location-grid"><LocationCard name="Vancouver" detail="British Columbia" /><LocationCard name="Burnaby" detail="British Columbia" /></div></section><section className="map-section content-section"><div className="map-copy"><span className="eyebrow"><i /> Find us</span><h2>2275 East Pender,<br /><em>Vancouver, BC.</em></h2><p>Reach out before your visit and we will help you find the right care for your vehicle.</p><a className="address-link" href="https://www.google.com/maps/search/?api=1&query=2275+East+Pender+Vancouver+BC+V5G+3E8" target="_blank" rel="noreferrer"><MapPin size={16} /> Get directions <ArrowUpRight size={15} /></a><Button onClick={() => navigate('contact')}>Contact Heef</Button></div><iframe title="Heef Auto Spa location" loading="lazy" src="https://www.google.com/maps?q=2275+East+Pender,+Vancouver,+BC,+Canada,+V5G+3E8&output=embed" /></section><FaqSection /></>;
}

function LocationCard({ name, detail }: { name: string; detail: string }) {
  return <article className="location-card"><span className="location-pin"><MapPin size={18} /></span><div><span className="card-eyebrow">Service area</span><h3>{name}</h3><p>{detail}</p></div><ArrowUpRight size={18} /></article>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', vehicle: '', service: 'Car Wash', date: '', details: '' });
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Appointment request from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nVehicle: ${form.vehicle}\nService: ${form.service}\nPreferred date: ${form.date}\n\n${form.details}`);
    window.location.href = `mailto:roger.pastora@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return <><PageHero eyebrow="Let’s take care of your vehicle" title={<>Start with a<br /><em>conversation.</em></>} description="Tell us what you drive, what you have in mind, and we’ll help you find the right next step." image={photos.detail} /><section className="contact-section content-section"><div className="contact-info"><SectionIntro eyebrow="Get in touch" title="We’re here for the next step." description="Reach out by phone, email, or use the appointment form and we’ll get back to you through the details you provide." /><div className="contact-links"><a href="tel:+17788475752"><span><Phone size={17} /></span><small>Call us</small><strong>+1 778 847 5752</strong></a><a href="mailto:roger.pastora@gmail.com"><span><Mail size={17} /></span><small>Email us</small><strong>roger.pastora@gmail.com</strong></a><a href="https://www.google.com/maps/search/?api=1&query=2275+East+Pender+Vancouver+BC+V5G+3E8" target="_blank" rel="noreferrer"><span><MapPin size={17} /></span><small>Visit us</small><strong>2275 East Pender, Vancouver</strong></a></div><div className="social-row"><span>Follow along</span><a href="https://www.facebook.com/share/19AY9UindT/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17} /></a><a href="https://www.facebook.com/share/19AY9UindT/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a></div></div><form className="booking-form" onSubmit={submit}><div className="form-heading"><span className="eyebrow"><i /> Request an appointment</span><h2>Tell us a little<br /><em>about the drive.</em></h2></div><div className="form-grid"><label>Full name<input required value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Your name" /></label><label>Phone number<input required type="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder="+1 000 000 0000" /></label><label>Email address<input required type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" /></label><label>Vehicle make & model<input required value={form.vehicle} onChange={(event) => update('vehicle', event.target.value)} placeholder="e.g. 2022 Audi Q5" /></label><label>Service required<select value={form.service} onChange={(event) => update('service', event.target.value)}>{serviceItems.map((service) => <option key={service.title}>{service.title}</option>)}</select></label><label>Preferred date<input required type="date" value={form.date} onChange={(event) => update('date', event.target.value)} /></label><label className="full-field">Additional details<textarea value={form.details} onChange={(event) => update('details', event.target.value)} placeholder="Tell us anything helpful about your vehicle or what you would like cared for." rows={4} /></label></div><button className="button form-submit" type="submit">Request an appointment <ArrowRight size={16} /></button>{sent && <div className="form-success"><Check size={17} /><span>Your email app should open with the request ready to send. Thank you.</span></div>}</form></section><section className="contact-map"><iframe title="Heef Auto Spa map" loading="lazy" src="https://www.google.com/maps?q=2275+East+Pender,+Vancouver,+BC,+Canada,+V5G+3E8&output=embed" /></section><FaqSection /></>;
}

function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  return <section className="faq-section content-section"><div className="faq-title"><span className="eyebrow"><i /> Good to know</span><h2>Questions, <em>answered.</em></h2><p>If you do not see what you are looking for, call or email us and we will help.</p></div><div className="faq-list">{faqs.map((faq, index) => <div className={open === index ? 'faq-item open' : 'faq-item'} key={faq.question}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>0{index + 1}</span><strong>{faq.question}</strong><ChevronDown size={18} /></button>{open === index && <p>{faq.answer}</p>}</div>)}</div></section>;
}

function Privacy({ navigate }: { navigate: (page: Page) => void }) {
  return <section className="privacy-page content-section"><button className="back-link" onClick={() => navigate('home')}><ChevronLeft size={16} /> Back home</button><span className="eyebrow"><i /> Heef Auto Spa</span><h1>Privacy <em>Policy</em></h1><p className="privacy-date">Last updated December 2024</p><div className="privacy-copy"><p>Heef Auto Spa respects your privacy. This policy explains the information we receive when you contact us through this website.</p><h2>Information you provide</h2><p>When you request an appointment, you may provide your name, phone number, email address, vehicle information, preferred date, and additional details. We use this information to respond to your request and discuss available services.</p><h2>How we use information</h2><p>We use contact details only to communicate about your request, answer questions, and coordinate vehicle care. We do not sell your personal information.</p><h2>Questions</h2><p>For questions about this policy, contact roger.pastora@gmail.com or +1 778-847-5752.</p></div></section>;
}

function Footer({ navigate }: { navigate: (page: Page) => void }) {
  return <footer className="site-footer"><div className="footer-top"><div className="footer-brand"><img src="/logo.svg" alt="Heef Auto Spa" /><p>Shine beyond the drive.<br />Automotive care in Vancouver and Burnaby.</p><a className="footer-facebook" href="https://www.facebook.com/share/19AY9UindT/" target="_blank" rel="noreferrer"><Facebook size={16} /> Facebook</a></div><div className="footer-column"><span>Explore</span><button onClick={() => navigate('home')}>Home</button><button onClick={() => navigate('about')}>About Us</button><button onClick={() => navigate('services')}>Services</button><button onClick={() => navigate('gallery')}>Gallery</button></div><div className="footer-column"><span>Visit</span><button onClick={() => navigate('areas')}>Service Areas</button><button onClick={() => navigate('contact')}>Contact</button><a href="https://www.google.com/maps/search/?api=1&query=2275+East+Pender+Vancouver+BC+V5G+3E8" target="_blank" rel="noreferrer">Directions</a><button onClick={() => navigate('privacy')}>Privacy Policy</button></div><div className="footer-contact"><span>Start a conversation</span><a href="tel:+17788475752">+1 778 847 5752 <ArrowUpRight size={14} /></a><a href="mailto:roger.pastora@gmail.com">roger.pastora@gmail.com <ArrowUpRight size={14} /></a><p>2275 East Pender<br />Vancouver, BC, V5G 3E8</p></div></div><div className="footer-bottom"><span>© 2024 Heef Auto Spa. All rights reserved.</span><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions <ArrowUpRight size={13} /></a><span>Vancouver · Burnaby</span></div></footer>;
}

export default App;
