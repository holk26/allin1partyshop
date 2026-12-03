import { ArrowUpRight, Clock3, MapPin, Phone, Sparkles } from 'lucide-react'
import './Landing.css'

type Location = {
  index: string
  city: string
  region: string
  address: string
  phone: string
  phoneHref: string
  image: string
  url: string
  cta: string
}

const LOCATIONS: Location[] = [
  {
    index: '01',
    city: 'Comox Valley',
    region: 'Comox, British Columbia',
    address: '861 Shamrock Place, Comox BC',
    phone: '250-338-6678',
    phoneHref: 'tel:+12503386678',
    image: '/images/tented-reception.webp',
    url: 'https://comox.app.moonsbow.com',
    cta: 'Browse the Comox Valley catalog',
  },
  {
    index: '02',
    city: 'Campbell River',
    region: 'Campbell River, British Columbia',
    address: '1360 Homewood Road, Campbell River BC',
    phone: '250-287-8159',
    phoneHref: 'tel:+12502878159',
    image: '/images/wedding-tablescape.webp',
    url: 'https://campbellriver.app.moonsbow.com',
    cta: 'Browse the Campbell River catalog',
  },
]

const MARQUEE_ITEMS = [
  'Comox Valley',
  'Campbell River',
  'Toll free 1-844-338-6678',
  'Tents · Tables · Chairs · Linen · Décor',
  'Request online — we confirm personally',
]

function Marquee() {
  const row = (
    <>
      {MARQUEE_ITEMS.map((item) => (
        <span key={item}>
          <i /> {item}
        </span>
      ))}
    </>
  )
  return (
    <div className="top-marquee" aria-hidden="true">
      <div className="marquee-track">
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  )
}

function LocationCard({ loc }: { loc: Location }) {
  return (
    <article className="store-card">
      <a
        className="store-image"
        href={loc.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open the ${loc.city} online store`}
      >
        <img src={loc.image} alt={`Party rental setup by All In One Party Shop in ${loc.city}`} />
        <span className="store-index">{loc.index}</span>
        <span className="store-open">
          Visit store <ArrowUpRight size={15} strokeWidth={2.4} />
        </span>
      </a>
      <div className="store-copy">
        <p className="store-region">{loc.region}</p>
        <h2>{loc.city}</h2>
        <ul className="store-facts">
          <li>
            <MapPin size={15} strokeWidth={2.2} /> {loc.address}
          </li>
          <li>
            <Phone size={15} strokeWidth={2.2} /> <a href={loc.phoneHref}>{loc.phone}</a>
          </li>
          <li>
            <Clock3 size={15} strokeWidth={2.2} /> Pickup at this warehouse
          </li>
        </ul>
        <a className="button button-primary store-cta" href={loc.url} target="_blank" rel="noreferrer">
          {loc.cta} <ArrowUpRight size={17} strokeWidth={2.4} />
        </a>
      </div>
    </article>
  )
}

export default function App() {
  return (
    <div className="site-shell">
      <Marquee />

      <header className="site-header">
        <a className="brand" href="/" aria-label="All In One Party Shop — home">
          <span className="brand-small">All In One</span>
          <span className="brand-main">
            Party <em>Shop</em>
          </span>
          <span className="brand-sub">Vancouver Island</span>
        </a>
        <p className="header-tagline">Create · Decorate · Celebrate</p>
        <div className="header-actions">
          <a className="quote-button" href="tel:+18443386678">
            <Phone size={14} strokeWidth={2.4} /> 1-844-338-6678
          </a>
        </div>
      </header>

      <main>
        <section className="hero-picker">
          <p className="eyebrow">
            <span className="live-dot" /> Party &amp; event equipment rental
          </p>
          <h1>
            One party shop.
            <br />
            <span className="hero-accent">Two locations.</span>
          </h1>
          <p className="hero-intro">
            Choose your location to browse the catalog, check availability and send your rental request online. Our
            team confirms every request personally — nothing is auto-booked.
          </p>
        </section>

        <section className="stores" aria-label="Choose your location">
          {LOCATIONS.map((loc) => (
            <LocationCard key={loc.city} loc={loc} />
          ))}
        </section>

        <section className="trust-strip" aria-label="Company highlights">
          <div>
            <strong>2</strong>
            <span>Warehouses on Vancouver Island</span>
          </div>
          <div>
            <strong>600+</strong>
            <span>Items in the full catalog</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>Online rental requests</span>
          </div>
          <div>
            <strong>1994</strong>
            <span>Family-owned ever since</span>
          </div>
        </section>

        <section className="help-strip">
          <Sparkles size={18} strokeWidth={2} />
          <p>
            Not sure which location serves you? Call us toll free at <a href="tel:+18443386678">1-844-338-6678</a> or
            write to <a href="mailto:cv@allin1partyshop.com">cv@allin1partyshop.com</a> — we deliver and install
            across the Comox Valley and Campbell River.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} All In One Party Shop — Comox Valley &amp; Campbell River, BC</p>
      </footer>
    </div>
  )
}
