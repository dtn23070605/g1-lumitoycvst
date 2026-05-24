export default function AboutPage() {
  const values = [
    { icon: '🌱', title: 'Safety First', desc: 'Every product meets international child safety standards. No compromises.' },
    { icon: '🎓', title: 'Education-Led', desc: 'Designed with educators to ensure genuine learning outcomes for every child.' },
    { icon: '🇻🇳', title: 'Made for Vietnam', desc: 'Full Vietnamese language support, aligned with local curriculum and culture.' },
    { icon: '♻️', title: 'Eco-Conscious', desc: 'Sustainable materials and packaging — responsible for future generations.' },
    { icon: '💡', title: 'AR Innovation', desc: 'Pioneering augmented reality in Vietnamese educational toys for ages 4–8.' },
    { icon: '❤️', title: 'Family Values', desc: 'We build toys that bring families together through shared discovery and play.' },
  ]

  const team = [
    { name: 'Team Member 1', role: 'CEO & Founder', emoji: '👩‍💼' },
    { name: 'Team Member 2', role: 'Head of Product', emoji: '👨‍💻' },
    { name: 'Team Member 3', role: 'Marketing Lead', emoji: '👩‍🎨' },
    { name: 'Team Member 4', role: 'Operations', emoji: '👨‍🔧' },
    { name: 'Team Member 5', role: 'AR Developer', emoji: '👩‍💻' },
  ]

  return (
    <>
      {/* Hero */}
      <section className="about-hero">
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div className="hero-badge">✨ Our Story</div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>
            We believe every child deserves magical learning
          </h1>
          <p style={{ color: 'var(--lumi-gray)', fontSize: '1.1rem', lineHeight: 1.7 }}>
            LumiToy was born from a simple frustration: parents couldn't find a toy that was safe, educational, engaging, and affordable — all at once. So we built one.
          </p>
        </div>
      </section>

      {/* Story */}
      <div className="about-story">
        <div className="about-grid">
          <div style={{ background: 'linear-gradient(135deg, #F3EEFF, #FFF8E7)', borderRadius: '20px', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8rem' }}>
            🌍
          </div>
          <div className="about-text">
            <h2>Our Story</h2>
            <p>
              Every day, Vietnamese parents face the same impossible task: finding a toy online that they can actually trust. Is it safe? Will my child learn from it? Will they still care about it next week?
            </p>
            <p>
              LumiToy started as a university entrepreneurship project and became something much bigger. We discovered that 70% of toys on the Vietnamese market lack proper safety certification, age-appropriate content, or real educational value.
            </p>
            <p>
              We set out to fix that — by combining physical toys with augmented reality technology, Vietnamese language content, and rigorous safety standards. The result is LumiToy: a new standard for educational play in Vietnam.
            </p>
            <a href="/contact" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>Get in Touch →</a>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div style={{ background: 'var(--lumi-purple)', color: 'white', padding: '60px 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '20px', padding: '2.5rem', border: '1px solid rgba(255,255,255,0.15)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎯</div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--lumi-yellow)' }}>Our Mission</h3>
            <p style={{ opacity: 0.85, lineHeight: 1.8 }}>
              To transform the way Vietnamese children learn by making world-class educational toys accessible, safe, and genuinely fun — at a price every family can afford.
            </p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '20px', padding: '2.5rem', border: '1px solid rgba(255,255,255,0.15)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🚀</div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--lumi-yellow)' }}>Our Vision</h3>
            <p style={{ opacity: 0.85, lineHeight: 1.8 }}>
              To become Vietnam's leading educational toy brand — where every child between 4 and 8 has access to a LumiToy that sparks a lifelong love of learning.
            </p>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="values-section">
        <div className="values-inner">
          <div className="section-title">
            <h2>What We Stand For</h2>
            <p>Six principles that guide every product we build and every decision we make.</p>
          </div>
          <div className="values-grid">
            {values.map(v => (
              <div key={v.title} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="team-section" id="team">
        <div className="section-title">
          <h2>Meet the Team</h2>
          <p>The people behind LumiToy — passionate about kids, learning, and building something meaningful.</p>
        </div>
        <div className="team-grid">
          {team.map(m => (
            <div key={m.name} className="team-card">
              <div className="team-avatar-placeholder">{m.emoji}</div>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </div>
          ))}
        </div>
        <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--lumi-gray)', fontSize: '0.9rem' }}>
          💡 Replace placeholder names with your actual team members' names and photos.
        </p>
      </div>
    </>
  )
}
