import Image from 'next/image'
import LumiClassicsImage from './productimages/LumiClassics.png'
import LumiDoctorKitImage from './productimages/LumiDoctorKit.png'
import LumiElectronicsImage from './productimages/LumiElectronics.png'
import LumiGloobyEarthImage from './productimages/LumiGloobyEarth.png'
import LumiPlugoAnimalsImage from './productimages/LumiPlugoAnimals.png'
import LumiTunesImage from './productimages/LumiTunes.png'

export default function HomePage() {
  const products = [
    {
      name: 'Lumi Glooby Earth',
      price: '595,000',
      age: 'Ages 4–8',
      badge: 'Flagship ⭐',
      image: LumiGloobyEarthImage,
      desc: 'An AR-powered smart globe that brings the world to life. Scan any country and watch it transform into an interactive 3D experience.',
      tags: ['AR Globe', 'Geography', 'STEM', 'Vietnamese'],
      color: '#F3EEFF',
    },
    {
      name: 'Lumi Plugo Animals',
      price: '450,000',
      age: 'Ages 4–8',
      badge: 'Best Seller 🔥',
      image: LumiPlugoAnimalsImage,
      desc: 'Interactive animal learning kit with AR animals that leap off the cards. Learn animal sounds, habitats, and facts through play.',
      tags: ['Animals', 'AR Cards', 'Nature', 'Fun'],
      color: '#FFF8E7',
    },
    {
      name: 'Lumi Classics',
      price: '495,000',
      age: 'Ages 4–8',
      badge: 'New 🆕',
      image: LumiClassicsImage,
      desc: 'Timeless board games reimagined with AR magic. Classic games meet modern technology for endless family fun.',
      tags: ['Board Game', 'Family', 'Strategy', 'Classic'],
      color: '#E8F9F6',
    },
    {
      name: 'Lumi Electronics',
      price: '450,000',
      age: 'Ages 6–10',
      badge: 'Popular ⚡',
      image: LumiElectronicsImage,
      desc: 'Discover the world of electronics, one circuit at a time. Build real circuits and watch AR simulations explain how they work.',
      tags: ['Electronics', 'STEM', 'Coding', 'Science'],
      color: '#FFF0F5',
    },
    {
      name: 'Lumi Tunes',
      price: '495,000',
      age: 'Ages 4–8',
      badge: 'Creative 🎵',
      image: LumiTunesImage,
      desc: 'A musical journey where kids create beats, learn instruments, and compose their own songs with AR music guides.',
      tags: ['Music', 'Creative', 'Rhythm', 'Art'],
      color: '#FFF8E7',
    },
    {
      name: 'Lumi Doctor Kit',
      price: '495,000',
      age: 'Ages 4–8',
      badge: 'Role Play 🩺',
      image: LumiDoctorKitImage,
      desc: 'Become a little doctor! AR-enhanced medical kit teaches children about the human body, health, and caring for others.',
      tags: ['Role Play', 'Health', 'Science', 'Empathy'],
      color: '#F3EEFF',
    },
  ]

  const features = [
    { icon: '🛡️', title: 'Safety Certified', desc: 'Designed to meet EN71, ASTM & QCVN standards with certified non-toxic materials.' },
    { icon: '🇻🇳', title: 'Vietnamese Language', desc: 'Full Vietnamese language support — designed for local kids and families.' },
    { icon: '📱', title: 'Free App Included', desc: 'Download the LumiToy app for iOS and Android, free with every purchase.' },
    { icon: '🎓', title: 'Curriculum Aligned', desc: 'Content designed to complement the Vietnamese national curriculum for ages 4–8.' },
    { icon: '♻️', title: 'Eco-Friendly', desc: 'Sustainable packaging and materials — good for kids and the planet.' },
    { icon: '🏆', title: 'Award Winning', desc: 'Recognized by educators and parents for outstanding educational value.' },
  ]

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-badge">🌟 AR Educational Toys</div>
        <h1>
          Learning is <span className="highlight">magical</span><br />
          when play leads the way
        </h1>
        <p>LumiToy brings augmented reality into children's hands — turning curiosity into discovery, one toy at a time. Safe, certified, and loved by kids across Vietnam.</p>
        <div className="hero-btns">
          <a href="#products" className="btn-primary">Explore Products 🎁</a>
          <a href="/about" className="btn-secondary">Our Story →</a>
        </div>
      </section>

      {/* Stats bar */}
      <div className="stats-bar">
        <div className="stats-inner">
          <div className="stat-item">
            <div className="stat-num">6</div>
            <div className="stat-label">Product Lines</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">4–8</div>
            <div className="stat-label">Age Range</div>
          </div>
          <div className="stat-item">
            <div className="stat-num" style={{fontSize:'1rem', paddingTop:'0.4rem'}}>EN71 · ASTM · QCVN</div>
            <div className="stat-label">Safety Standards</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">2 yr</div>
            <div className="stat-label">Warranty</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">Free</div>
            <div className="stat-label">App Included</div>
          </div>
        </div>
      </div>

      {/* Products */}
      <section className="section" id="products">
        <div className="section-title">
          <h2>Our Product Collection</h2>
          <p>Each toy is a doorway to a different world of learning — pick your adventure.</p>
        </div>
        <div className="products-grid">
          {products.map((p) => (
            <div key={p.name} className="product-card">
              <div className="product-badge">{p.badge}</div>
              <div className="product-img" style={{ background: `linear-gradient(135deg, ${p.color}, white)` }}>
                <Image
                  src={p.image}
                  alt={p.name}
                  width={280}
                  height={200}
                  style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                />
              </div>
              <div className="product-info">
                <div className="product-age">{p.age}</div>
                <div className="product-name">{p.name}</div>
                <div className="product-desc">{p.desc}</div>
                <div className="product-tags">
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <div className="product-footer">
                  <div className="product-price">
                    {p.price} <span>VND</span>
                  </div>
                  <a href="https://shopee.vn" target="_blank" rel="noopener noreferrer" className="btn-buy">Buy Now</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <div className="features-section">
        <div className="features-inner">
          <div className="section-title" style={{ color: 'white' }}>
            <h2 style={{ color: 'white' }}>Why Parents Choose LumiToy</h2>
            <p style={{ color: 'rgba(255,255,255,0.75)' }}>We built LumiToy to solve the exact problems parents face when buying educational toys online.</p>
          </div>
          <div className="features-grid">
            {features.map(f => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center', padding: '80px 2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Ready to spark your child's curiosity?</h2>
        <p style={{ color: 'var(--lumi-gray)', marginBottom: '2rem', fontSize: '1.05rem' }}>Shop LumiToy on Shopee, Lazada, or TikTok Shop — delivered to your door.</p>
        <div className="hero-btns">
          <a href="https://shopee.vn" target="_blank" rel="noopener noreferrer" className="btn-primary">Shop on Shopee 🛒</a>
          <a href="/contact" className="btn-secondary">Ask a Question →</a>
        </div>
      </section>
    </>
  )
}
