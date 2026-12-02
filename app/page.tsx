"use client";

import { FormEvent } from "react";

const phone = "210-786-0203";
const email = "jmedi2561@yahoo.com";
const services = [
  { n: "01", title: "Lawn mowing", desc: "A fresh, even cut that keeps your lawn neat and ready to enjoy.", icon: "✳" },
  { n: "02", title: "Edging", desc: "Crisp lines along sidewalks, driveways, and garden beds.", icon: "⌁" },
  { n: "03", title: "Weed eating", desc: "The finishing touch around fences, trees, and hard-to-reach spots.", icon: "〰" },
  { n: "04", title: "Yard cleanup", desc: "Clear away the overgrowth and bring a little order back outside.", icon: "✦" },
];

function LeafMark() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M31.7 7.5C20.6 7.7 11 10.3 9.2 18.2c-1.2 5.3 2.4 9.2 7.6 8.9 8-.4 12-9.2 14.9-19.6Z" fill="currentColor"/><path d="M9 32.5c4.5-8.1 10-13.1 17.8-18.4" stroke="#f4f6e9" strokeWidth="2.2" strokeLinecap="round"/></svg></span>;
}

function LawnArtwork() {
  return <div className="artwork" aria-label="Illustration of a freshly cut lawn" role="img">
    <div className="sun"/><div className="cloud cloud-one"/><div className="cloud cloud-two"/>
    <div className="hill hill-back"/><div className="hill hill-front"/>
    <div className="lawn-stripe stripe-one"/><div className="lawn-stripe stripe-two"/><div className="lawn-stripe stripe-three"/>
    <div className="tree tree-left"><i/><b/></div><div className="tree tree-right"><i/><b/></div>
    <div className="art-caption"><span className="caption-dot"/>A little care goes a long way</div>
    <div className="art-stamp"><span>SA</span><small>LOCAL<br/>LAWN CARE</small></div>
  </div>;
}

export default function Home() {
  function handleQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Quote request from ${data.get("name")}`);
    const body = encodeURIComponent(`Hi John,\n\nI'd like a quote for ${data.get("service")} in ${data.get("address")}.\n\n${data.get("message")}\n\nYou can reach me at ${data.get("phone")} or by replying to this email.\n\nThank you,\n${data.get("name")}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }
  return <>
    <div className="announcement"><span className="announcement-dot"/>Proudly serving San Antonio, Texas <span className="announcement-sep">✳</span> Friendly local lawn care</div>
    <header className="site-header"><a className="brand" href="#top" aria-label="John's Lawn Service home"><LeafMark/><span>John's Lawn Service<small>LOCAL LAWN CARE</small></span></a>
      <nav aria-label="Main navigation"><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      <a className="header-call" href={`tel:${phone}`}><span className="phone-icon">↗</span> {phone}</a>
    </header>
    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-copy"><div className="eyebrow"><span/>GOOD LAWN DAYS START HERE</div>
          <h1>A yard you’re<br/>happy to <em>come home to.</em></h1>
          <p className="hero-lede">Thoughtful lawn care that makes your outside feel like your favorite place. Serving homes across San Antonio.</p>
          <div className="hero-actions"><a className="button button-dark" href={`tel:${phone}`}>Call John <span>↗</span></a><a className="text-link" href="#services">Explore services <span>↓</span></a></div>
          <div className="hero-proof"><span className="proof-avatars"><i>J</i><i>✳</i><i>SA</i></span><span>Personal service, right here in<br/><strong>San Antonio, TX</strong></span></div>
        </div>
        <div className="hero-art"><LawnArtwork/><div className="floating-note"><span>✳</span><p>Fresh cut.<br/><b>Fresh start.</b></p></div></div>
        <div className="hero-vertical">ROOTED IN SAN ANTONIO · EST. WITH CARE</div>
      </section>
      <div className="ticker"><div><span>✳</span> MOWING <i>·</i> EDGING <i>·</i> WEED EATING <i>·</i> YARD CLEANUP <i>·</i> SAN ANTONIO, TX <i>·</i> <span>✳</span> MOWING <i>·</i> EDGING <i>·</i> WEED EATING <i>·</i> YARD CLEANUP <i>·</i> SAN ANTONIO, TX <i>·</i></div></div>
      <section className="services section-wrap" id="services"><div className="section-heading"><div><div className="eyebrow"><span/>HOW WE CAN HELP</div><h2>Good work.<br/><em>Great-looking yard.</em></h2></div><p>From the regular mow to the cleanup you’ve been putting off, John can help your yard look its best.</p></div>
        <div className="service-grid">{services.map(service=><article className="service-card" key={service.n}><div className="service-top"><span>{service.n} / 04</span><b>{service.icon}</b></div><h3>{service.title}</h3><p>{service.desc}</p><a href="#contact" aria-label={`Ask about ${service.title}`}>Ask about this <span>↗</span></a></article>)}</div>
      </section>
      <section className="about" id="about"><div className="about-inner section-wrap"><div className="about-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><LeafMark/><span className="about-spark">✳</span><span className="about-label">A NEIGHBORLY KIND OF SERVICE</span></div><div className="about-copy"><div className="eyebrow eyebrow-light"><span/>A NOTE FROM JOHN</div><h2>Your lawn is part of home.<br/><em>Let’s make it feel that way.</em></h2><p>John’s Lawn Service brings a personal touch to the everyday work of keeping a yard neat. Straightforward help, careful finishing, and a friendly face right here in San Antonio.</p><a href={`mailto:${email}`} className="button button-light">Get in touch <span>↗</span></a></div></div></section>
      <section className="contact section-wrap" id="contact"><div className="contact-intro"><div className="eyebrow"><span/>LET’S TALK ABOUT YOUR YARD</div><h2>Ready for a<br/><em>fresh start?</em></h2><p>Tell John a little about what you need. Your email app will open with the details ready to send.</p><div className="contact-direct"><a href={`tel:${phone}`}><span>CALL JOHN</span>{phone} <b>↗</b></a><a href={`mailto:${email}`}><span>EMAIL</span>{email} <b>↗</b></a></div></div>
        <form className="quote-form" onSubmit={handleQuote}><div className="form-title"><span>01 — 04</span><h3>Request a quote</h3></div><label>Your name<input name="name" placeholder="How should we address you?" required/></label><div className="form-row"><label>Phone number<input name="phone" type="tel" placeholder="(210) 555-0123" required/></label><label>Neighborhood or address<input name="address" placeholder="San Antonio, TX" required/></label></div><label>What can we help with?<select name="service" defaultValue="Lawn mowing"><option>Lawn mowing</option><option>Edging</option><option>Weed eating</option><option>Yard cleanup</option><option>A few things</option></select></label><label>A few details<textarea name="message" rows={3} placeholder="Anything John should know?"/></label><button type="submit" className="button button-dark submit-button">Send quote request <span>↗</span></button><small className="form-note">This opens a prefilled email to John. No information is stored on this website.</small></form>
      </section>
    </main>
    <footer className="footer"><div className="footer-main"><a className="brand brand-footer" href="#top"><LeafMark/><span>John's Lawn Service<small>LOCAL LAWN CARE</small></span></a><p>Good lawn care, from your<br/>San Antonio neighbor.</p><a className="footer-top" href="#top">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} John’s Lawn Service</span><span>San Antonio, Texas</span><a href={`mailto:${email}`}>{email}</a></div></footer>
  </>;
}
