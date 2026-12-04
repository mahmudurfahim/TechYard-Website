import Effects from './Effects';

// ---- Edit content here ----------------------------------------------------
const CONTACT = {
  email: 'techyard.asia@gmail.com',
  phoneHref: 'tel:+8801759809769',
  facebook: 'https://www.facebook.com/techyard.asia',
  linkedin: 'https://www.linkedin.com/company/techyard-asia/',
};

const PRODUCTS = [
  {
    id: 'dropdoor',
    name: 'DropDoor',
    icon: '/dropdoor.png',
    kind: 'Reselling App for Business Owners',
    text: 'Sell products without holding stock. DropDoor gives business owners and resellers the products, so they can focus on selling.',
    status: 'Available on Android',
    color: 'green',
    links: [
      { label: 'App', href: 'https://play.google.com/store/apps/details?id=dropdoor.app', primary: true },
      { label: 'Facebook', href: 'https://www.facebook.com/app.dropdoor' },
    ],
  },
  {
    id: 'hullor',
    name: 'hullor',
    serif: true,
    kind: 'Ecommerce Store',
    text: 'An online store where almost every kind of product is available at retail. Order on the website, on Android or through Facebook.',
    status: 'Order Now',
    statusHref: 'https://tryhullor.com',
    color: 'gold',
    links: [
      { label: 'Website', href: 'https://tryhullor.com', primary: true },
      { label: 'App', href: 'https://play.google.com/store/apps/details?id=com.hullor.app' },
      { label: 'Facebook', href: 'https://www.facebook.com/hullor.shopbd/' },
    ],
  },
  {
    id: 'outreach',
    name: 'OutReach',
    icon: '/outreach.png',
    kind: 'Digital Solutions',
    text: 'We help businesses get seen, get customers and save time.',
    tags: ['Meta Ad Promotion', 'Promotional Video', 'App and Website', 'Message AI Automation'],
    status: 'Taking Clients',
    color: 'blue',
    links: [
      { label: 'Message Us', href: 'https://m.me/outreachtechbd', primary: true },
    ],
  },
];

const ABOUT =
  'TechYard is the parent company. Each product has its own brand, its own customers and its own focus, while sharing tools, know-how and one standard of work.';

const DETAILS = [
  {
    id: 'dropdoor', name: 'DropDoor', icon: '/dropdoor.png', color: 'green',
    head: 'Resell without the stock.',
    body: 'DropDoor is an Android app made for business owners and resellers. Pick products from the app and sell them to your own customers, without buying or storing stock first.',
    who: 'For business owners and resellers',
  },
  {
    id: 'hullor', name: 'hullor', serif: true, color: 'gold',
    head: 'Almost everything, in one store.',
    body: 'Hullor is our ecommerce store. Customers can find almost every kind of product at retail and order on the website, in the Android app or through the Facebook page.',
    who: 'For everyday shoppers',
  },
  {
    id: 'outreach', name: 'OutReach', icon: '/outreach.png', color: 'blue',
    head: 'Digital work that brings customers.',
    body: 'OutReach is our digital technology agency. It runs Meta ad promotion, makes promotional videos, builds apps and websites, and sets up AI automation for Messenger and WhatsApp messages.',
    who: 'For businesses that want more customers',
  },
];

const PRINCIPLES = [
  { t: 'Start small', d: 'We launch the simplest useful version first.' },
  { t: 'Ship fast', d: 'Real users see real work in weeks, not quarters.' },
  { t: 'Listen and improve', d: 'What people tell us decides what we build next.' },
];

const MARQUEE = ['Reselling', 'Ecommerce', 'Meta Ads', 'Video Editing', 'Websites', 'Mobile Apps', 'AI Automation', 'Messenger and WhatsApp'];
// ----------------------------------------------------------------------------

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const isExternal = (href) => href.startsWith('http');

export default function Home() {
  const lines = [['We', 'build'], ['digital', 'businesses.']];
  let wi = 0;

  return (
    <>
      <Effects />
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <a className="mark" href="#top" aria-label="TechYard home">
          <img src="/techyard.png" alt="" width="30" height="30" />
          TechYard
        </a>
        <nav aria-label="Main">
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a className="nav-cta" href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="aurora" aria-hidden="true"><span className="o1" /><span className="o2" /><span className="o3" /></div>
          <div className="grid-bg" aria-hidden="true" />
          <div className="hero-in">
            <h1 aria-label="We build digital businesses.">
              {lines.map((line, li) => (
                <span key={li}>
                <span className="line" aria-hidden="true">
                  {line.map((w, k) => (
                    <span key={w}>
                      <span className="mask"><span className="word" style={{ '--i': wi++ }}>{w}</span></span>
                      {k < line.length - 1 ? ' ' : null}
                    </span>
                  ))}
                </span>
                {li < lines.length - 1 ? ' ' : null}
                </span>
              ))}
            </h1>
            <p className="lede">
              TechYard is an Asia-based technology company. We run three businesses:
              DropDoor, a reselling app for business owners; hullor, an online store for almost any product;
              and OutReach, a digital agency for ads, videos, websites, apps and AI automation.
            </p>
            <div className="actions">
              <a className="btn solid" href="#products">See our products <Arrow /></a>
              <a className="btn ghost" href="#contact">Contact us</a>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[0, 1].map((k) => (
              <ul key={k}>
                {MARQUEE.map((m) => <li key={m + k}>{m}</li>)}
              </ul>
            ))}
          </div>
        </div>

        <section id="products" className="products" aria-labelledby="products-h">
          <h2 id="products-h" className="section-title" data-reveal>What we run</h2>
          <div className="stack">
            {PRODUCTS.map((p) => (
              <article key={p.id} id={p.id} className={`card ${p.color}`} data-spot data-reveal>
                <div className="glow" aria-hidden="true" />
                <div className="card-in">
                  <div className="card-head">
                    {p.icon && <img className="ico" src={p.icon} alt="" width="56" height="56" />}
                    <p className="kind">{p.kind}</p>
                    <h3 className={p.serif ? 'serif' : undefined}>{p.name}</h3>
                  </div>
                  <div className="card-body">
                    <p className="text">{p.text}</p>
                    {p.tags && <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
                    {p.statusHref ? (
                      <a className="status link" href={p.statusHref} target="_blank" rel="noopener noreferrer"><span className="pulse" aria-hidden="true" />{p.status} <Arrow /></a>
                    ) : (
                      <p className="status"><span className="pulse" aria-hidden="true" />{p.status}</p>
                    )}
                    <div className="links">
                      {p.links.map((l) => (
                        <a
                          key={l.href}
                          className={`pill${l.primary ? ' primary' : ''}`}
                          href={l.href}
                          {...(isExternal(l.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          {l.label} {l.primary && <Arrow />}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about" aria-labelledby="about-h">
          <h2 id="about-h" className="section-title" data-reveal>How TechYard works</h2>
          <p className="statement" data-lit>
            {ABOUT.split(' ').map((w, i) => (<span key={i}><span className="w">{w}</span>{' '}</span>))}
          </p>
          <div className="details">
            {DETAILS.map((d, i) => (
              <article key={d.id} className={`detail ${d.color}`} data-reveal style={{ '--d': `${i * 90}ms` }}>
                <div className="detail-top">
                  {d.icon && <img className="ico sm" src={d.icon} alt="" width="44" height="44" />}
                  <h3 className={d.serif ? 'serif' : undefined}>{d.name}</h3>
                </div>
                <p className="detail-head">{d.head}</p>
                <p className="detail-body">{d.body}</p>
                <p className="detail-who">{d.who}</p>
                <a className="detail-link" href={`#${d.id}`}>See {d.serif ? 'Hullor' : d.name} <Arrow /></a>
              </article>
            ))}
          </div>
          <ul className="principles">
            {PRINCIPLES.map((p, i) => (
              <li key={p.t} data-reveal style={{ '--d': `${i * 90}ms` }}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-h">
          <div className="contact-glow" aria-hidden="true" />
          <h2 id="contact-h" className="big" data-reveal>Let’s build<br />something.</h2>
          <p className="contact-sub" data-reveal>
            Want to work with us, sell through DropDoor or get ads, a website, an app or AI automation from OutReach? Write or call.
          </p>
          <a className="mail" href={`mailto:${CONTACT.email}`} data-reveal>{CONTACT.email}</a>
          <div className="contact-row" data-reveal>
            <a className="pill primary" href={CONTACT.phoneHref}>Call Us</a>
            <a className="pill" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a className="pill" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </section>
      </main>

      <footer className="foot">
        <span>© {new Date().getFullYear()} TechYard. Asia.</span>
        <span className="foot-links">
          <a href="#dropdoor">DropDoor</a>
          <a href="https://tryhullor.com" target="_blank" rel="noopener noreferrer">Hullor</a>
          <a href="#outreach">OutReach</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </span>
      </footer>
    </>
  );
}
