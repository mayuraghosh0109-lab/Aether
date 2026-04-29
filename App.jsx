import { useState, useEffect, useRef } from 'react';
import './App.css';
import AdminDashboard from './AdminDashboard';
import { CartProvider, useCart } from './CartContext';
import CartPage from './CartPage';
import CheckoutPage from './CheckoutPage';
import OrderConfirmation from './OrderConfirmation';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import RitualDetailPage from './RitualDetailPage';
import LifestyleDetailPage from './LifestyleDetailPage';

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

const DEFAULT_SESSIONS = [
  {
    id: 1,
    role: 'Vedic Astrology',
    shortRole: 'Vedic Astrology',
    avatar: '🌙',
    startingPrice: 'from ₹1,500',
    badges: ['Jyotish', 'D9 Charts', 'Karmic Astrology'],
    prices: ['₹1,500', '₹900', '₹1,200', '₹2,200'],
  },
  {
    id: 2,
    role: 'Reiki',
    shortRole: 'Reiki',
    avatar: '✨',
    startingPrice: 'from ₹1,200',
    badges: ['Distance Healing', 'Sound Bath', 'Chakra Scan'],
    prices: ['₹1,200', '₹750', '₹1,000', '₹2,000'],
  },
  {
    id: 3,
    role: 'Tarot & Oracle Reading',
    shortRole: 'Tarot & Oracle Reading',
    avatar: '🔮',
    startingPrice: 'from ₹999',
    badges: ['Celtic Cross', 'Past Lives', 'Relationship Spreads'],
    prices: ['₹999', '₹599', '₹850', '₹1,800'],
  },
  {
    id: 4,
    role: 'Numerology',
    shortRole: 'Numerology',
    avatar: '🌿',
    startingPrice: 'from ₹1,800',
    badges: ['Life Path', 'Name Analysis', 'Vastu Audit'],
    prices: ['₹1,800', '₹1,100', '₹1,400', '₹2,800'],
  },
  {
    id: 5,
    role: 'Crystal Healing· Aura Reading',
    shortRole: 'Crystal Healing · Aura Reading',
    avatar: '🪬',
    startingPrice: 'from ₹1,100',
    badges: ['Aura Scan', 'Crystal Grids', 'Energy Clearing'],
    prices: ['₹1,100', '₹700', '₹950', '₹1,900'],
  },
  {
    id: 6,
    role: 'Vastu  Consultant',
    shortRole: 'Vastu Consultant',
    avatar: '🌿',
    startingPrice: 'from ₹2,500',
    badges: ['Vastu', 'Expert', 'Vastu Shastra'],
    prices: ['₹1,800', '₹1,100', '₹1,400', '₹2,800'],
  },
  {
    id: 7,
    role: 'Business Vastu',
    shortRole: 'Business Vastu',
    avatar: '🪬',
    startingPrice: 'from ₹2,800',
    badges: ['Vastu Expert', 'Vastu Shastra', 'Business vastu'],
    prices: ['₹2,500', '₹1,800', '₹1,500', '₹1,200'],
  },
  {
    id: 8,
    role: 'Spritual Logo Designing',
    shortRole: 'Spritual Logo Designing',
    avatar: '🌿',
    startingPrice: 'from ₹3,500',
    badges: ['symbologist', 'professional logo', 'business logo'],
    prices: ['₹2,900', '₹3,300', '₹2,400', '₹3,000'],
  },
  {
    id: 9,
    role: 'Handwriting Analysis',
    shortRole: 'Handwriting Analysis',
    avatar: '🪬',
    startingPrice: 'from ₹2,400',
    badges: ['Graphology', 'personality', 'symbologist'],
    prices: ['₹2,200', '₹1,500', '₹990', '₹1,900'],
  },
  {
    id: 10,
    role: 'Manifestation',
    shortRole: 'Manifestation',
    avatar: '🌿',
    startingPrice: 'from ₹1,500',
    badges: ['Life Path', 'visualization', 'manifest'],
    prices: ['₹1,200', '₹1,100', '₹990', '₹700'],
  },
  {
    id: 11,
    role: 'Life Councelling',
    shortRole: 'Life councelling',
    avatar: '🌙',
    startingPrice: 'from ₹1,500',
    badges: ['Jyotish', 'D9 Charts', 'Karmic Astrology'],
    prices: ['₹1,300', '₹900', '₹750', '₹600'],
  }
];

// Load sessions from localStorage or use defaults
const Sessions = (() => {
  try {
    const saved = localStorage.getItem('aether_sessions');
    return saved ? JSON.parse(saved) : DEFAULT_SESSIONS;
  } catch (e) {
    console.error('Error loading sessions:', e);
    return DEFAULT_SESSIONS;
  }
})();

const SESSION_TYPES = [
  { icon: '🎥', name: 'Video Call', dur: '60 minutes' },
  { icon: '⚡', name: 'Quick Reading', dur: '30 minutes' },
  { icon: '🌐', name: 'Distance Healing', dur: '45 minutes' },
  { icon: '📋', name: 'Full Report', dur: 'Written + Call' },
];

const ORACLE_MESSAGES = [
  'The stars whisper that what you seek already lives within you. Still the mind, and you shall hear it.',
  'A threshold is near. Trust the path that feels uncertain — it leads to your greatest becoming.',
  'Release what was never truly yours to carry. Lightness is your natural state.',
  'The moon sees what the sun cannot. Turn inward tonight and allow the shadows to speak their wisdom.',
  'Your ancestors walk with you. The struggle you face carries the weight of generations being healed through your choices.',
  'Abundance flows when you cease to grip it. Open your hands and your heart simultaneously.',
  'Three signs have been placed on your path this week. You have seen them but questioned them. Trust what you felt first.',
  'The answer you seek will not come through thinking — it will arrive through stillness and surrender.',
  'That which you resist holds your greatest gift. The door you have been avoiding is the one you must open.',
  'A cycle completes itself. Honor what it taught you before you cross into what is next.',
];

const CHAKRA_NAMES = {
  c7: 'Crown (Sahasrara) — Consciousness & Divinity',
  c6: 'Third Eye (Ajna) — Intuition & Insight',
  c5: 'Throat (Vishuddha) — Expression & Truth',
  c4: 'Heart (Anahata) — Love & Compassion',
  c3: 'Solar Plexus (Manipura) — Power & Will',
  c2: 'Sacral (Svadhisthana) — Creativity & Pleasure',
  c1: 'Root (Muladhara) — Grounding & Security',
};

const PARTICLE_COLORS = ['#C9A96E', '#E8C98A', '#9B8EC4', '#C4BCE0', '#F5F7FA', '#7A9E8A'];

const RITUALS = [
  { symbol: '🌕', title: 'Full Moon', desc: 'Release what no longer serves' },
  { symbol: '🌑', title: 'New Moon Manifestation', desc: "Set intentions, write your desires, and plant seeds of transformation under the dark moon's powerful energy." },
  { symbol: '🧘', title: 'Chakra balancing', desc: 'Balance you Chakras' },
  { symbol: '🕯️', title: 'Ancestral healing', desc: 'Honor and heal lineage' },
];

const MEDIA_ITEMS = [
  { type: 'video', thumb: 'video-thumb', badge: 'new', badgeLabel: 'New', duration: '42:18', cat: 'Video · Astrology', title: 'Understanding Your Rising Sign', meta: 'How the ascendant shapes your outer personality and life path.', author: 'by Devika Sharma', price: 'Free' },
  { type: 'book', thumb: 'book-thumb', badge: 'premium', badgeLabel: 'Premium', duration: null, cat: 'Book · Chakras', title: 'The Seven Gates: A Chakra Handbook', meta: '108 pages · PDF + ePub formats included', author: 'by Arjun Mehta', price: '₹499' },
  { type: 'audio', thumb: 'audio-thumb', badge: 'free', badgeLabel: 'Free', duration: '17:44', cat: 'Audio · Meditation', title: 'Full Moon Release Meditation', meta: 'Guided breathwork and visualization for letting go.', author: 'by Priya Nair', price: 'Free' },
  { type: 'course', thumb: 'course-thumb', badge: 'premium', badgeLabel: 'Premium', duration: null, cat: 'Course · Tarot', title: 'Tarot Mastery: From Zero to Reader', meta: '12 video lessons · Workbook · Live Q&A included', author: 'by Priya Nair', price: '₹3,999' },
  { type: 'video', thumb: 'video-thumb', badge: 'premium', badgeLabel: 'Premium', duration: '1:08:33', cat: 'Video · Healing', title: 'Distance Reiki: How It Actually Works', meta: 'The science and practice behind non-local healing.', author: 'by Arjun Mehta', price: '₹299' },
  { type: 'book', thumb: 'book-thumb', badge: 'free', badgeLabel: 'Free', duration: null, cat: 'Book · Numerology', title: 'Your Numbers, Your Destiny', meta: "56 pages · Beginner's guide to numerology", author: 'by Rohit Verma', price: 'Free' },
];

const SUB_BOXES = [
  { icon: '💜', name: 'Chakra Box', price: '₹1,999', desc: 'Focus on one chakra per month. Crystals, oils, affirmations, and guided audio.', bg: 'linear-gradient(135deg,rgba(37,43,74,0.6),rgba(40,20,60,0.6))', featured: false },
  { icon: '🌹', name: 'Love Healing', price: '₹2,499', desc: 'Heart chakra tools, rose quartz, self-love rituals, and cord-cutting guides.', bg: '', featured: true },
  { icon: '⚡', name: 'Manifestation', price: '₹2,199', desc: 'Citrine, moon water, scripting journal, and full ritual kit for abundance.', bg: 'linear-gradient(135deg,rgba(20,40,30,0.6),rgba(30,60,40,0.6))', featured: false },
  { icon: '🛡️', name: 'Protection', price: '₹1,799', desc: 'Black tourmaline, evil eye talisman, salt bowl ritual, and protection sigils.', bg: 'linear-gradient(135deg,rgba(30,20,40,0.6),rgba(50,30,60,0.6))', featured: false },
];

// ─────────────────────────────────────────────
// SMALL REUSABLE COMPONENTS
// ─────────────────────────────────────────────

function SectionHeader({ label, title, sub, centerDivider }) {
  return (
    <>
      <p className="section-label reveal">{label}</p>
      <h2 className="section-title reveal reveal-delay-1" dangerouslySetInnerHTML={{ __html: title }} />
      <div className="divider reveal reveal-delay-2" style={centerDivider ? { margin: '1.5rem auto' } : {}} />
      {sub && <p className="section-sub reveal reveal-delay-2">{sub}</p>}
    </>
  );
}

// ─────────────────────────────────────────────
// SECTION: NAVBAR
// ─────────────────────────────────────────────


function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Safe cart usage (must always be called at top level)
  let cartCount = 0;
  const cartContext = useCart();

  if (cartContext?.getCartCount) {
    cartCount = cartContext.getCartCount();
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      id="navbar"
      style={{
        padding: scrolled ? '0.8rem 3rem' : '1.2rem 3rem'
      }}
    >
      <a href="#hero" className="nav-logo">
        Æ<span>ther</span>
      </a>

      <ul className="nav-links">
        {[
          ['#spiritual', 'Tools'],
          ['#healing', 'Healing'],
          ['#rituals', 'Rituals'],
          ['#shop', 'Shop'],
          ['#booking', 'Book'],
          ['#media', 'Library']
        ].map(([href, label]) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <a href="#cart" className="nav-cart-btn">
          🛒 Cart
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </a>

        <a href="#booking" className="nav-cta">
          Begin Your Path
        </a>
      </div>
    </nav>
  );
}


// ─────────────────────────────────────────────
// SECTION: HERO
// ─────────────────────────────────────────────

function Hero() {
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    bottom: `${Math.random() * 30}%`,
    width: `${Math.random() * 3 + 1}px`,
    height: `${Math.random() * 3 + 1}px`,
    background: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
    dur: `${Math.random() * 6 + 6}s`,
    delay: `${Math.random() * 8}s`,
  }));

  return (
    <section id="hero">
      <div className="hero-bg" />
      <div className="aurora" />

      {/* Sacred geometry rings */}
      {[500, 700, 900].map((size, i) => (
        <div
          key={size}
          className="sacred-ring"
          style={{ width: size, height: size, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', animationDelay: `${i * 2}s` }}
        />
      ))}

      {/* Particles */}
      <div className="particles">
        {particles.map(p => (
          <div
            key={p.id}
            className="particle"
            style={{ left: p.left, bottom: p.bottom, width: p.width, height: p.height, background: p.background, '--dur': p.dur, '--delay': p.delay }}
          />
        ))}
      </div>

      <div className="hero-content">
        <p className="hero-eyebrow">✦ Spiritual · Healing · Mystical ✦</p>
        <h1 className="hero-title">Your Inner &amp; <em>Outer</em> World,<br />Harmonized.</h1>
        <p className="hero-sub">Spiritual tools, healing rituals, and lifestyle guidance — woven together on one sacred platform.</p>
        <a href="#spiritual" className="hero-cta">Explore Your Path</a>
      </div>

      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SECTION: QUICK NAV
// ─────────────────────────────────────────────

const QN_ITEMS = [
  {
    href: '#spiritual', label: 'Astrology',
    svg: <svg viewBox="0 0 52 52" fill="none"><circle cx="26" cy="26" r="10" stroke="#C9A96E" strokeWidth="1" /><circle cx="26" cy="26" r="20" stroke="#C9A96E" strokeWidth="0.5" strokeDasharray="3 3" /><line x1="26" y1="6" x2="26" y2="46" stroke="#C9A96E" strokeWidth="0.5" /><line x1="6" y1="26" x2="46" y2="26" stroke="#C9A96E" strokeWidth="0.5" /><circle cx="26" cy="26" r="3" fill="#C9A96E" /></svg>,
  },
  {
    href: '#healing', label: 'Healing',
    svg: <svg viewBox="0 0 52 52" fill="none"><path d="M26 10 L26 42 M10 26 L42 26" stroke="#9B8EC4" strokeWidth="1.5" strokeLinecap="round" /><circle cx="26" cy="26" r="6" stroke="#9B8EC4" strokeWidth="1" /><path d="M26 6 L26 14 M26 38 L26 46 M6 26 L14 26 M38 26 L46 26" stroke="#9B8EC4" strokeWidth="0.5" opacity="0.5" /></svg>,
  },
  {
    href: '#rituals', label: 'Rituals',
    svg: <svg viewBox="0 0 52 52" fill="none"><path d="M26 8 L30 20 L43 20 L33 28 L37 40 L26 32 L15 40 L19 28 L9 20 L22 20 Z" stroke="#C9A96E" strokeWidth="1" fill="none" /><circle cx="26" cy="26" r="4" fill="#C9A96E" opacity="0.4" /></svg>,
  },
  {
    href: '#shop', label: 'Products',
    svg: <svg viewBox="0 0 52 52" fill="none"><path d="M20 20 L26 10 L32 20 L38 20 L35 36 L17 36 L14 20 Z" stroke="#7A9E8A" strokeWidth="1" fill="none" /><path d="M26 10 L26 36" stroke="#7A9E8A" strokeWidth="0.5" strokeDasharray="2 2" /><circle cx="26" cy="24" r="3" stroke="#7A9E8A" strokeWidth="0.8" /></svg>,
  },
  {
    href: '#community', label: 'Community',
    svg: <svg viewBox="0 0 52 52" fill="none"><circle cx="26" cy="20" r="7" stroke="#C9857A" strokeWidth="1" /><circle cx="14" cy="30" r="5" stroke="#C9857A" strokeWidth="0.8" opacity="0.6" /><circle cx="38" cy="30" r="5" stroke="#C9857A" strokeWidth="0.8" opacity="0.6" /><path d="M10 44 Q26 36 42 44" stroke="#C9857A" strokeWidth="1" fill="none" /></svg>,
  },
  {
    href: '#subscribe', label: 'Courses',
    svg: <svg viewBox="0 0 52 52" fill="none"><rect x="14" y="14" width="24" height="24" rx="4" stroke="#C9A96E" strokeWidth="1" /><path d="M20 26 L24 30 L32 22" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M26 8 L26 14 M26 38 L26 44" stroke="#C9A96E" strokeWidth="0.5" opacity="0.5" /></svg>,
  },
];

function QuickNav() {
  return (
    <div id="quick-nav">
      <div className="quick-nav-grid">
        {QN_ITEMS.map(item => (
          <a key={item.href} href={item.href} className="qn-item">
            <div className="qn-icon">{item.svg}</div>
            <span className="qn-label">{item.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SECTION: SPIRITUAL TOOLS
// ─────────────────────────────────────────────

function SpiritualTools() {
  return (
    <section id="spiritual">
      <div className="section-inner">
        <SectionHeader label="✦ Spiritual Tools & Knowledge" title="Ancient Wisdom,<br>Modern Clarity" sub="Explore the full spectrum of spiritual sciences — from vedic astrology to tarot, numerology to divination." />

        <div className="tools-grid">
          {/*Astrology */}
          <div className="tool-card reveal reveal-delay-1">
            <div className="tool-accent gold">
              <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#C9A96E" strokeWidth="1" /><path d="M12 4 L12 20 M4 12 L20 12" stroke="#C9A96E" strokeWidth="0.7" /><circle cx="12" cy="12" r="2" fill="#C9A96E" opacity="0.6" /><circle cx="12" cy="4" r="1.5" fill="#C9A96E" /><circle cx="20" cy="12" r="1.5" fill="#C9A96E" /></svg>
            </div>
            <h3 className="tool-title">Astrology</h3>
            <p className="tool-desc">Birth chart deep-dives, D9/D60 guides, compatibility readings, Panchang, Muhurta, and personalized planetary remedies.</p>
            <div className="tool-tags">
              {['Birth Charts', 'Transits', 'Muhurta'].map(t => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>

          {/*Numerology*/}
          <div className="tool-card reveal reveal-delay-2">
            <div className="tool-accent lavender">
              <svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="2" stroke="#9B8EC4" strokeWidth="1" /><text x="12" y="16" textAnchor="middle" fill="#9B8EC4" fontSize="10" fontFamily="serif">7</text></svg>
            </div>
            <h3 className="tool-title">Numerology</h3>
            <p className="tool-desc">Life path calculator, phone number & name analysis, lucky dates, and destiny number readings personalized to your vibration.</p>
            <div className="tool-tags">
              {['Life Path', 'Name Reading', 'Lucky Dates'].map(t => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>

          {/*Tarot*/}
          <div className="tool-card reveal reveal-delay-3">
            <div className="tool-accent rose">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 3 L14 9 L20 9 L15.5 13 L17.5 19 L12 15 L6.5 19 L8.5 13 L4 9 L10 9 Z" stroke="#C9857A" strokeWidth="1" fill="none" /></svg>
            </div>
            <h3 className="tool-title">Tarot & Divination</h3>
            <p className="tool-desc">Daily card pulls, full learn-tarot courses, oracle readings, and book private sessions with our gifted readers.</p>
            <div className="tool-tags">
              {['Daily Cards', 'Sessions', 'Learn Tarot'].map(t => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>

          {/*Palmistry*/}
          <div className="tool-card reveal reveal-delay-1">
            <div className="tool-accent sage">
              <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="10" r="4" stroke="#7A9E8A" strokeWidth="1" /><path d="M8 14 Q4 18 6 21 Q12 18 18 21 Q20 18 16 14" stroke="#7A9E8A" strokeWidth="1" fill="none" /></svg>
            </div>
            <h3 className="tool-title">Palmistry & Aura Reading</h3>
            <p className="tool-desc">Upload your palm photo for AI-assisted analysis, or book a live aura scan and face reading session with our specialists.</p>
            <div className="tool-tags">
              {['Palm Reading', 'Aura Scan', 'Face Reading'].map(t => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>

          {/*Dashboard*/}
          <div className="tool-card reveal reveal-delay-2" style={{ gridColumn: 'span 2' }}>
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <div className="tool-accent gold" style={{ marginBottom: '1.5rem' }}>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M12 2 L13.8 8.2 L20 8.2 L15 12 L16.8 18.2 L12 14.4 L7.2 18.2 L9 12 L4 8.2 L10.2 8.2 Z" stroke="#C9A96E" strokeWidth="0.8" fill="rgba(201,169,110,0.1)" /></svg>
                </div>
                <h3 className="tool-title">Personalized Dashboard</h3>
                <p className="tool-desc">Enter your birth details and receive a living dashboard — your daily energy forecast, personalized rituals, planetary hours, moon phase guidance, and custom remedies updated every morning.</p>
              </div>
              <div style={{ flex: 1, padding: '1.5rem', background: 'rgba(201,169,110,0.05)', borderRadius: '12px', border: '1px solid rgba(201,169,110,0.1)' }}>
                <p style={{ fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>Today's Energies</p>
                {[
                  ['Moon Phase', '🌒 Waxing Crescent'],
                  ['Sun in', '♉ Taurus'],
                  ['Energy Level', '✦ High Manifestation'],
                  ['Lucky Color', '🟣 Violet'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                    <span style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>{k}</span>
                    <span style={{ fontSize: '0.83rem', color: 'var(--moonstone)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SECTION: HEALING
// ─────────────────────────────────────────────

function Healing() {
  const chakras = ['c7', 'c6', 'c5', 'c4', 'c3', 'c2', 'c1'];
  const [tooltip, setTooltip] = useState(null);

  return (
    <section id="healing">
      <div className="section-inner">
        <SectionHeader
          label="✦ Healing & Metaphysics"
          title='Restore Your<br><em style="font-style:italic;color:var(--lavender-light);">Sacred Energy</em>'
        />
        <div className="healing-layout">
          <div className="reveal">
            <p className="section-sub" style={{ marginBottom: '2rem' }}>
              Seven energy centers. One aligned being. Explore our comprehensive healing system — from Reiki to crystal grids to sound bath frequencies.
            </p>
            <ul className="healing-list">
              {[
                ['01', 'Reiki & Distance Healing', 'Certified practitioners offer remote sessions, Level 1–3 courses, and personal chakra diagnosis reports.'],
                ['02', 'Crystal Encyclopedia & Shop', '500+ crystal profiles, cleansing guides, programming rituals, and custom crystal grids for every intention.'],
                ['03', 'Sound Healing Frequencies', 'Solfeggio frequencies, binaural beats, live sound baths, and chakra-tuned audio meditations.'],
                ['04', 'Chakra Meditation Audios', 'Guided meditations, breathing practices, and visualization journeys for each of the seven centers.'],
              ].map(([num, title, desc]) => (
                <li key={num} className="healing-item">
                  <span className="healing-num">{num}</span>
                  <div className="healing-text"><h4>{title}</h4><p>{desc}</p></div>
                </li>
              ))}
            </ul>
          </div>

          <div className="chakra-display reveal reveal-delay-2">
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(155,142,196,0.12) 0%, transparent 70%)', borderRadius: '50%' }} />
            <div className="chakra-body">
              {chakras.map((c, i) => (
                <div key={c}>
                  <div
                    className={`chakra-dot ${c}`}
                    title={CHAKRA_NAMES[c]}
                    onClick={() => setTooltip(tooltip === c ? null : c)}
                  />
                  {i < chakras.length - 1 && <div className="chakra-dot-line" />}
                </div>
              ))}
            </div>
            <div style={{ position: 'absolute', bottom: '10px', textAlign: 'center', width: '100%' }}>
              {tooltip
                ? <p style={{ fontSize: '0.75rem', color: 'var(--lavender-light)', padding: '0 1rem' }}>✦ {CHAKRA_NAMES[tooltip]}</p>
                : <p style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Click any chakra to explore</p>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SECTION: RITUALS
// ─────────────────────────────────────────────

function Rituals() {
  const rituals = [
    {
      id: "full-moon",
      icon: "🌕",
      name: "Full Moon Ceremony",
      desc: "Release what no longer serves",
    },
    {
      id: "new-moon",
      icon: "🌑",
      name: "New Moon Manifestation",
      desc: "Plant seeds of intention",
    },
    {
      id: "chakra",
      icon: "🧘",
      name: "Chakra Balancing",
      desc: "Align your energy centers",
    },
    {
      id: "ancestor",
      icon: "🕯️",
      name: "Ancestral Healing",
      desc: "Honor and heal lineage",
    },
  ];

  return (
    <section id="rituals" className="section">
      <div className="rituals-grid">
        {rituals.map((ritual, index) => (
          <div key={ritual.id} className="ritual-card">
            <div className="ritual-icon">{ritual.icon}</div>
            <h3>{ritual.name}</h3>
            <p className="ritual-desc">{ritual.desc}</p>

            <Link
              to={`/ritual/${ritual.id}`}
              className="ritual-learn-btn"
            >
              Learn More →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
// ─────────────────────────────────────────────
// SECTION: SHOP
// ─────────────────────────────────────────────

function ProductCard({ product }) {
  const cart = useCart();
  const addToCart = cart?.addToCart || (() => { });

  const [showAdded, setShowAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      type: 'product',
      name: product.name,
      price: product.price,
      icon: product.icon,
      avatar: product.icon,
      quantity: 1
    });

    setShowAdded(true);
    setTimeout(() => setShowAdded(false), 2000);
  };

  return (
    <div className="shop-card">
      <div className="shop-icon">{product.icon}</div>

      <h3>{product.name}</h3>

      <p className="shop-price">{product.price}</p>

      <p className="shop-desc">{product.desc}</p>

      <button
        className={`add-to-cart-btn ${showAdded ? 'added' : ''}`}
        onClick={handleAddToCart}
      >
        {showAdded ? '✓ Added to Cart!' : '🛒 Add to Cart'}
      </button>
    </div>
  );
}

const PRODUCTS = [
  { id: 1, icon: '💎', name: 'Amethyst Cluster', price: '₹1,800', desc: 'Peace & intuition' },
  { id: 2, icon: '🌙', name: 'Moon Water Kit', price: '₹900', desc: 'Lunar charging set' },
  { id: 3, icon: '🕯️', name: 'Ritual Candles', price: '₹600', desc: 'Set of 7 chakra candles' },
  { id: 4, icon: '📿', name: 'Rudraksha Mala', price: '₹3,500', desc: '108 beads for meditation' },
  { id: 5, icon: '🧿', name: 'Evil Eye Amulet', price: '₹750', desc: 'Protection charm' },
  { id: 6, icon: '🌺', name: 'Sage Bundle', price: '₹450', desc: 'Energy cleansing' },
  { id: 7, icon: '⚗️', name: 'Essential Oil Set', price: '₹2,200', desc: '7 sacred oils' },
];

function Shop() {
  return (
    <section id="shop" className="section">
      <div className="section-header">
        <h2 className="section-title">Sacred Shop</h2>
        <p className="section-subtitle">
          Curated tools for your spiritual practice
        </p>
      </div>

      <div className="grid-3">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SECTION: ORACLE
// ─────────────────────────────────────────────

function Oracle() {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('The cosmos awaits your question. Speak, and the universe will answer.');
  const [isAsking, setIsAsking] = useState(false);
  const [sphereGlow, setSphereGlow] = useState(false);

  const consult = () => {
    if (isAsking) return;
    setIsAsking(true);
    setSphereGlow(true);
    setResponse('...');
    setTimeout(() => {
      const msg = ORACLE_MESSAGES[Math.floor(Math.random() * ORACLE_MESSAGES.length)];
      setResponse(msg);
      setSphereGlow(false);
      setIsAsking(false);
    }, 2000);
  };

  return (
    <section id="oracle">
      <div className="section-inner">
        <SectionHeader
          label="✦ AI Oracle"
          title='"Ask the<br>Universe"'
          sub="Pose your question to the cosmic oracle. Receive channelled guidance drawn from ancient wisdom."
          centerDivider
        />

        <div className="oracle-container reveal reveal-delay-3">
          <div
            className="oracle-sphere"
            onClick={consult}
            style={sphereGlow ? { boxShadow: '0 0 100px rgba(155,142,196,0.6), inset 0 0 60px rgba(0,0,0,0.5)' } : {}}
          >
            <span className="sphere-symbol">🔮</span>
          </div>

          <div className="oracle-input">
            <input
              type="text"
              value={question}
              onChange={e => setQuestion(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && consult()}
              placeholder="What is my soul seeking right now...?"
            />
            <button className="oracle-btn" onClick={consult}>Ask</button>
          </div>

          <div className="oracle-response" style={{ opacity: isAsking ? 0.3 : 1 }}>
            {response}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SECTION: LIFESTYLE
// ─────────────────────────────────────────────

function Lifestyle() {
  const lifestyles = [
    { icon: "🔢", title: "Numerology Reading", description: "..." },
    { icon: "🏛️", title: "Vastu Consultation", description: "..." },
    { icon: "💎", title: "Crystal Healing", description: "..." },
    { icon: "🌈", title: "Chakra Balancing", description: "..." },
  ];

  return (
    <section id="lifestyle" className="section">
      <div className="lifestyle-grid">
        {lifestyles.map((lifestyle, index) => (
          <div key={index} className="lifestyle-card">
            <div className="lifestyle-icon">{lifestyle.icon}</div>
            <h3>{lifestyle.title}</h3>
            <p>{lifestyle.description}</p>

            <Link
              to={`/lifestyle/${index}`}
              className="lifestyle-learn-btn"
            >
              Learn More →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SECTION: COMMUNITY
// ─────────────────────────────────────────────

function Community() {
  const practitioners = [
    { avatar: '🔮', name: 'Shyama Ghosh', role: ' Holistic Spritual Master', desc: 'Specializes in Numerology, Astrology, Symbology, Reiki healing and Shakti healing.' },
    { avatar: '🌙', name: 'Ankita ghosh', role: 'Assistant Coulcellor', desc: 'numerology, Reiki Healing and councelling.' },
  ];

  return (
    <section id="community">
      <div className="section-inner">
        <SectionHeader label="✦ Community & Sessions" title="You're Not Walking<br>This Path Alone" centerDivider />

        <div className="community-stats reveal">
          {[['47k+', 'Members'], ['1,200+', 'Sessions Held'], ['98%', 'Satisfaction']].map(([num, label]) => (
            <div key={label} className="stat-item">
              <div className="stat-num">{num}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>

        <div className="session-cards">
          {practitioners.map((p, i) => (
            <div key={p.name} className={`session-card reveal reveal-delay-${i + 1}`}>
              <div className="session-avatar">{p.avatar}</div>
              <p className="session-name">{p.name}</p>
              <p className="session-role">{p.role}</p>
              <p className="session-desc">{p.desc}</p>
              <a href="#booking" className="session-book">Book Session</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SECTION: SUBSCRIPTIONS
// ─────────────────────────────────────────────

function Subscribe() {
  return (
    <section id="subscribe">
      <div className="section-inner">
        <SectionHeader
          label="✦ Subscription Boxes"
          title="Monthly Magic<br>Delivered"
          sub="Curated spiritual boxes charged under the full moon and delivered to your door. Each box contains crystals, rituals, tools, and a personalized reading."
        />
        <div className="sub-grid">
          {SUB_BOXES.map((box, i) => (
            <div
              key={box.name}
              className={`sub-card reveal reveal-delay-${(i % 3) + 1}${box.featured ? ' featured-sub' : ''}`}
              style={box.bg ? { background: box.bg } : {}}
            >
              <div className="sub-icon">{box.icon}</div>
              <p className="sub-name">{box.name}</p>
              <p className="sub-price">{box.price} <span>/month</span></p>
              <p className="sub-desc">{box.desc}</p>
              <button className="sub-btn">Subscribe</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SECTION: BOOKING
// ─────────────────────────────────────────────

function Booking() {
  const [selectedSession, setSelectedSession] = useState(null);
  const [selectedType, setSelectedType] = useState(null);

  const handleBooking = () => {
    if (!selectedSession || selectedType === null) {
      alert('Please select a service and session type');
      return;
    }

    const session = Sessions[selectedSession];
    const sessionType = SESSION_TYPES[selectedType];
    const price = session.prices[selectedType];

    alert(
      `Booking Request:\n\n` +
      `Service: ${session.role}\n` +
      `Type: ${sessionType.name} (${sessionType.dur})\n` +
      `Price: ${price}\n\n` +
      `We'll contact you shortly to confirm!`
    );

    // Reset selections
    setSelectedSession(null);
    setSelectedType(null);
  };

  return (
    <section id="booking" className="section booking-section">
      <div className="section-header">
        <h2 className="section-title">Book a Session</h2>
        <p className="section-subtitle">Choose your service and session type</p>
      </div>

      {/* Sessions Grid */}
      <div className="sessions-grid">
        {Sessions.map((session, index) => (
          <div
            key={session.id}
            className={`session-card ${selectedSession === index ? 'selected' : ''}`}
            onClick={() => setSelectedSession(index)}
          >
            <div className="session-avatar">{session.avatar}</div>
            <h3 className="session-role">{session.role}</h3>
            <p className="session-price">{session.startingPrice}</p>

            <div className="session-badges">
              {session.badges.map((badge, i) => (
                <span key={i} className="badge">{badge}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Session Types Selection */}
      {selectedSession !== null && (
        <div className="session-types-container">
          <h3 className="session-types-title">Select Session Type</h3>

          <div className="session-types-grid">
            {SESSION_TYPES.map((type, index) => (
              <div
                key={index}
                className={`session-type-card ${selectedType === index ? 'selected' : ''}`}
                onClick={() => setSelectedType(index)}
              >
                <div className="type-icon">{type.icon}</div>
                <h4 className="type-name">{type.name}</h4>
                <p className="type-duration">{type.dur}</p>
                <p className="type-price">{Sessions[selectedSession].prices[index]}</p>
              </div>
            ))}
          </div>

          <button onClick={handleBooking} className="book-now-btn">
            Confirm Booking
          </button>
        </div>
      )}
    </section>
  );
}

// ─────────────────────────────────────────────
// SECTION: MEDIA 
// ─────────────────────────────────────────────

function Media() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const freeVideos = [
    {
      id: 1,
      title: "Guided Meditation for Beginners",
      category: "🧘 Meditation",
      thumbnail: "🎧",
      description: "A peaceful 10-minute meditation to calm your mind and reduce stress",
      videoId: "https://www.youtube.com/watch?v=ZToicYcHIOU",
      duration: "10 min",
    },
    {
      id: 2,
      title: "Introduction to Tarot Reading",
      category: "🔮 Tarot",
      thumbnail: "🃏",
      description: "Learn what tarot is",
      videoId: "I6nRG4b4DRwhttps://www.youtube.com/watch?v=-phaUChto9o",
      duration: "15 min",
    },
    {
      id: 3,
      title: "Chakra Healing Guide",
      category: "💫 Healing",
      thumbnail: "🌈",
      description: "Understanding and balancing your seven chakras",
      videoId: "https://www.youtube.com/watch?v=01pay5_bSRQ&t=120s",
      duration: "20 min",
    },
    {
      id: 4,
      title: "Crystal Energy & Uses",
      category: "💎 Crystals",
      thumbnail: "💠",
      description: "Learn about different crystals and their healing properties",
      videoId: "https://www.youtube.com/watch?v=9jL6eDBGkvU",
      duration: "12 min",
    },
    {
      id: 5,
      title: "Moon Phases & Rituals",
      category: "🌙 Moon Magic",
      thumbnail: "🌕",
      description: "How to work with moon phases for manifestation and release",
      videoId: "https://www.youtube.com/watch?v=dA0XJDjqYl8",
      duration: "18 min",
    },
    {
      id: 6,
      title: "Spiritual Protection",
      category: "🛡️ Protection",
      thumbnail: "✨",
      description:
        "Techniques to protect your energy and create energetic boundaries",
      videoId: "https://www.youtube.com/watch?v=OjC72I1XfUA",
      duration: "14 min",
    },
  ];

  return (
    <div className="media-container">
      <h2>Media </h2>

      <div className="video-grid">
        {freeVideos.map((video) => (
          <div
            key={video.id}
            className="video-card"
            onClick={() => setSelectedVideo(video)}
          >
            <div className="thumbnail">{video.thumbnail}</div>
            <h3>{video.title}</h3>
            <p>{video.description}</p>
            <span>{video.duration}</span>
          </div>
        ))}
      </div>

      {selectedVideo && (
        <div className="video-modal">
          <h2>{selectedVideo.title}</h2>
          <iframe
            width="560"
            height="315"
            src={`https://www.youtube.com/embed/${selectedVideo.videoId}`}
            title={selectedVideo.title}
            frameBorder="0"
            allowFullScreen
          />
          <button onClick={() => setSelectedVideo(null)}>Close</button>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// SECTION: FOOTER
// ─────────────────────────────────────────────

function ContactUs() {
  const contactInfo = {
    phone: '+91 91529 98396',
    whatsapp: '919152998396',
    email: 'hello@aethermystics.com',
    address: 'Mumbai, Maharashtra, India',
    businessHours: 'Mon - Sat: 10 AM - 9 PM'
  };

  return (
    <section id="contact" className="section">
      <div className="section-header">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          We're here to guide you on your spiritual journey
        </p>
      </div>

      <div className="contact-grid">

        {/*Phone*/}
        <a href={`tel:${contactInfo.phone}`} className="contact-card">
          <div className="contact-icon">📱</div>
          <h3>Call Us</h3>
          <p className="contact-detail">{contactInfo.phone}</p>
          <span className="contact-action">Click to call →</span>
        </a>

        {/*WhatsApp*/}
        <a
          href={`https://wa.me/${contactInfo.whatsapp}?text=Hi! I'm interested in booking a session.`}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card whatsapp-card"
        >
          <div className="contact-icon">💬</div>
          <h3>WhatsApp</h3>
          <p className="contact-detail">Chat with us instantly</p>
          <span className="contact-action">Open WhatsApp →</span>
        </a>

        {/*Email*/}
        <a href={`mailto:${contactInfo.email}`} className="contact-card">
          <div className="contact-icon">✉️</div>
          <h3>Email Us</h3>
          <p className="contact-detail">{contactInfo.email}</p>
          <span className="contact-action">Send Email →</span>
        </a>

      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    { title: 'Explore', links: ['Astrology', 'Numerology', 'Tarot', 'Palmistry', 'Birth Charts'] },
    { title: 'Healing', links: ['Reiki Sessions', 'Crystal Guide', 'Sound Healing', 'Chakra Work', 'Meditations'] },
    { title: 'Community', links: ['Book a Session', 'Live Events', 'Forums', 'Courses', 'Newsletter'] },
  ];

  return (
    <footer>
      <div className="footer-inner">
        <div>
          <p className="footer-brand-name">Æther</p>
          <p className="footer-tagline">A sacred space where ancient wisdom meets modern seekers. Your inner and outer world, harmonized.</p>
          <div className="footer-social">
            {['ig', 'yt', 'sp', 'pt'].map(s => <a key={s} href="#" className="social-dot">{s}</a>)}
          </div>
        </div>
        {cols.map(col => (
          <div key={col.title} className="footer-col">
            <h5>{col.title}</h5>
            <ul>
              {col.links.map(l => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">© 2025 Æther. All rights reserved. Made with ✦ intention.</p>
        <p className="footer-copy">Privacy · Terms · Accessibility</p>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────
// SCROLL REVEAL HOOK
// ─────────────────────────────────────────────

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────

function WhatsAppFloatingButton() {
  const whatsappNumber = '919152998396';

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      'Hi! I found your website and would like to know more about your services.'
    );
    window.open(
      `https://wa.me/${whatsappNumber}?text=${message}`,
      '_blank'
    );
  };

  return (
    <div className="whatsapp-float" onClick={handleWhatsAppClick}>
      <svg
        viewBox="0 0 32 32"
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        fill="white"
      >
        <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 8.137-2.087c2.345 1.266 5.007 1.937 7.863 1.937 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.467c-2.482 0-4.908-0.646-7.07-1.87l-0.507-0.292-5.155 1.322 1.343-5.005-0.321-0.532c-1.355-2.24-2.073-4.815-2.073-7.423 0-7.984 6.5-14.484 14.484-14.484s14.484 6.5 14.484 14.484c0 7.984-6.5 14.484-14.484 14.484z" />

        <path d="M23.821 19.616c-0.391-0.196-2.312-1.141-2.669-1.271s-0.618-0.196-0.879 0.196c-0.261 0.391-1.011 1.271-1.239 1.532s-0.456 0.294-0.847 0.098c-0.391-0.196-1.649-0.607-3.141-1.937-1.161-1.035-1.945-2.313-2.173-2.704s-0.024-0.603 0.172-0.799c0.176-0.175 0.391-0.456 0.587-0.684s0.261-0.391 0.391-0.652c0.13-0.261 0.065-0.489-0.033-0.684s-0.879-2.119-1.205-2.901c-0.317-0.76-0.639-0.657-0.879-0.669-0.228-0.011-0.489-0.013-0.75-0.013s-0.684 0.098-1.043 0.489c-0.359 0.391-1.369 1.337-1.369 3.261s1.402 3.781 1.598 4.042c0.196 0.261 2.759 4.215 6.687 5.911 0.934 0.403 1.664 0.645 2.232 0.825 0.941 0.3 1.798 0.257 2.475 0.156 0.755-0.113 2.312-0.6 2.312-0.6z" />
      </svg>
    </div>
  );
}

// Main App Component  
function App() {
  useScrollReveal();

  return (
    <>
      <Navbar />
      <Hero />
      <QuickNav />
      <SpiritualTools />
      <Healing />
      <Rituals />
      <Shop />
      <Oracle />
      <Lifestyle />
      <Community />
      <Subscribe />
      <Booking />
      <Media />
      <ContactUs />
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}

// ─────────────────────────────────────────────
// APP WITH ADMIN ROUTING
// ─────────────────────────────────────────────


function AppWithRouting() {
  const getPath = () => window.location.hash || "#home";
  const [currentPath, setCurrentPath] = useState(getPath());

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(getPath());
    };

    window.addEventListener("hashchange", handleLocationChange);
    window.addEventListener("popstate", handleLocationChange);

    return () => {
      window.removeEventListener("hashchange", handleLocationChange);
      window.removeEventListener("popstate", handleLocationChange);
    };
  }, []);

  // Helper
  const withCart = (Component) => (
    <CartProvider>
      <Component />
    </CartProvider>
  );

  // Hash-based routes (your existing system)
  if (currentPath === "#admin") {
    return <AdminDashboard />;
  }

  if (currentPath === "#cart") {
    return withCart(CartPage);
  }

  if (currentPath === "#checkout") {
    return withCart(CheckoutPage);
  }

  if (currentPath.startsWith("#order-confirmation")) {
    return <OrderConfirmation />;
  }

  // NEW: React Router only for detail pages
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/ritual/:ritualId" element={<RitualDetailPage />} />
      <Route path="/lifestyle/:lifestyleId" element={<LifestyleDetailPage />} />
    </Routes>
  );
}

export default AppWithRouting;