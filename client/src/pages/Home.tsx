import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, MapPin, Menu, MessageCircle, Play, Send, Sparkles, X } from "lucide-react";

const images = {
  stage: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1400&q=85",
  crowd: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1400&q=85",
  wedding: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
  drone: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=85",
  portrait: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85",
  concert: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=85",
  studio: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1400&q=85",
  reel: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1600&q=85",
  print: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1000&q=85",
};

const services = [
  { label: "Events", image: images.stage },
  { label: "Photo + Film", image: images.wedding },
  { label: "Drone", image: images.drone },
  { label: "Crew + Gear", image: images.studio },
  { label: "Edit", image: images.portrait },
  { label: "Print", image: images.print },
];

const gallery = [
  { image: images.crowd, label: "Live / 01" },
  { image: images.wedding, label: "Wedding / 02" },
  { image: images.drone, label: "Aerial / 03" },
  { image: images.portrait, label: "Portrait / 04" },
  { image: images.concert, label: "Stage / 05" },
  { image: images.stage, label: "Energy / 06" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  useEffect(() => {
    const tiles = document.querySelectorAll<HTMLElement>(".image-tile");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tiles.forEach((tile) => tile.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    tiles.forEach((tile) => observer.observe(tile));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const submitEnquiry = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = `Hi GenZ Media!%0AName: ${encodeURIComponent(String(form.get("name") || "—"))}%0AService: ${encodeURIComponent(String(form.get("service") || "—"))}%0ABrief: ${encodeURIComponent(String(form.get("brief") || "—"))}`;
    window.open(`https://wa.me/919876543210?text=${message}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <main className="site-shell">
      <div className="scroll-progress" aria-hidden="true"><span style={{ height: `${scrollProgress}%` }} /><i style={{ top: `${scrollProgress}%` }} /></div>
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={closeMenu}><span>GZ</span> GenZ Media</a>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"}>
          <a href="#work" onClick={closeMenu}>Work</a><a href="#services" onClick={closeMenu}>Services</a><a href="#contact" onClick={closeMenu}>Book</a>
        </nav>
        <a className="header-cta" href="#contact">Book a shoot <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </header>

      <section className="visual-hero" id="top">
        <div className="hero-main-image image-tile"><img className="is-loaded" src={images.crowd} alt="Crowd and confetti at a live event" loading="eager" fetchPriority="high" decoding="async" onLoad={(event) => event.currentTarget.classList.add("is-loaded")} /></div>
        <div className="hero-side-stack"><div className="hero-side-image image-tile"><img src={images.wedding} alt="Wedding couple at golden hour" loading="lazy" decoding="async" onLoad={(event) => event.currentTarget.classList.add("is-loaded")} /><span>Weddings</span></div><div className="hero-side-image image-tile"><img src={images.drone} alt="Aerial landscape view" loading="lazy" decoding="async" onLoad={(event) => event.currentTarget.classList.add("is-loaded")} /><span>Drone cinema</span></div></div>
        <div className="hero-title"><span className="eyebrow">Creative production house</span><h1>Make it<br /><em>feel</em> real.</h1><a className="circle-scroll" href="#work" aria-label="Scroll to work"><ArrowDown size={18} /></a></div>
        <div className="hero-sticker"><Sparkles size={16} /><span>made<br />to move</span></div>
      </section>

      <section className="ticker"><div>EVENTS <i>✳</i> PHOTO <i>✳</i> FILM <i>✳</i> DRONE <i>✳</i> EDIT <i>✳</i> PRINT <i>✳</i> CREW <i>✳</i> EVENTS <i>✳</i> PHOTO <i>✳</i> FILM <i>✳</i> DRONE <i>✳</i> EDIT <i>✳</i> PRINT <i>✳</i></div></section>

      <section className="image-section" id="work"><div className="section-topline"><span>/ selected work</span><span>01 — 06</span></div><div className="gallery-grid">{gallery.map((item) => <a className="gallery-card image-tile" href="#contact" key={item.label}><img src={item.image} alt={item.label} loading="lazy" decoding="async" onLoad={(event) => event.currentTarget.classList.add("is-loaded")} /><span>{item.label}</span><ArrowUpRight size={18} /></a>)}</div></section>

      <section className="service-wall" id="services"><div className="section-topline"><span>/ bring us in for</span><span>visual menu</span></div><div className="service-grid">{services.map((service) => <a className="service-card image-tile" href="#contact" key={service.label}><img src={service.image} alt={service.label} loading="lazy" decoding="async" onLoad={(event) => event.currentTarget.classList.add("is-loaded")} /><div><strong>{service.label}</strong></div><ArrowUpRight size={20} /></a>)}</div></section>

      <section className="studio-strip"><div className="studio-photo image-tile"><img src={images.studio} alt="GenZ production studio setup" loading="lazy" decoding="async" onLoad={(event) => event.currentTarget.classList.add("is-loaded")} /></div><div className="studio-note"><span className="eyebrow">The studio</span><h2>Small team.<br /><em>Big energy.</em></h2><p>Based in Tenkasi. Available everywhere the story takes us.</p><a href="#contact" className="text-link">Make something <ArrowUpRight size={15} /></a></div></section>

      <section className="reel-banner"><div className="reel-copy"><span className="eyebrow">GenZ / showreel</span><h2>Press<br /><em>play.</em></h2><button className="play-button" aria-label="Play showreel"><Play size={18} fill="currentColor" /></button></div><div className="reel-image image-tile"><img src={images.reel} alt="Performer on stage in red light" loading="lazy" decoding="async" onLoad={(event) => event.currentTarget.classList.add("is-loaded")} /></div></section>

      <section className="contact-minimal" id="contact"><div className="contact-heading"><span className="eyebrow">/ start something</span><h2>Got a good<br /><em>one?</em></h2><a className="whatsapp-link" href="https://wa.me/919876543210" target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp · +91 98765 43210</a><span className="location"><MapPin size={14} /> Tenkasi, Tamil Nadu</span></div><form className="contact-form" onSubmit={submitEnquiry}><label>Name<input name="name" required placeholder="Your name" /></label><label>Service<select name="service" required defaultValue=""><option value="" disabled>Pick one</option><option>Events</option><option>Photo + film</option><option>Drone</option><option>Crew + gear</option><option>Print</option></select></label><label>Brief<textarea name="brief" rows={3} placeholder="Date, place, mood..." /></label><button className="submit-button" type="submit">{sent ? <><Check size={16} /> WhatsApp ready</> : <>Send brief <Send size={15} /></>}</button></form></section>

      <footer className="site-footer"><div className="footer-top"><a className="wordmark" href="#top"><span>GZ</span> GenZ Media</a><p>Stories with a pulse.<br />Tenkasi / everywhere else by brief.</p><a href="#top" className="back-top">Back to top <ArrowUpRight size={14} /></a></div><div className="footer-bottom"><span>© 2025 GenZ Media</span><span>Events · Drone · Photo · Film · Print</span></div></footer>
    </main>
  );
}
