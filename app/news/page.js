export default function NewsPage() {
  const news = [
    {
      tag: 'Launch',
      emoji: '🚀',
      title: 'LumiToy officially launches on Shopee & TikTok Shop',
      desc: 'We are thrilled to announce that all 6 LumiToy products are now available on Shopee and TikTok Shop, with free shipping on orders over 300,000 VND.',
      date: 'May 2026',
      color: '#F3EEFF',
    },
    {
      tag: 'Product',
      emoji: '🌍',
      title: 'Lumi Glooby Earth — Our AR Globe wins Best STEM Toy Award',
      desc: 'Lumi Glooby Earth has been recognized by the Vietnamese Education Technology Association as the most innovative STEM toy of 2026 for children aged 4–8.',
      date: 'April 2026',
      color: '#FFF8E7',
    },
    {
      tag: 'Community',
      emoji: '👨‍👩‍👧',
      title: '500+ parents share their LumiToy stories on Facebook',
      desc: 'Our community is growing! Over 500 parents have shared videos of their children learning with LumiToy products. The joy on their faces says it all.',
      date: 'March 2026',
      color: '#E8F9F6',
    },
    {
      tag: 'Safety',
      emoji: '🛡️',
      title: 'LumiToy receives international safety certification',
      desc: 'All LumiToy products have been independently tested and certified to meet international toy safety standards EN71 and ASTM F963.',
      date: 'February 2026',
      color: '#FFF0F5',
    },
    {
      tag: 'Research',
      emoji: '📊',
      title: 'Survey: 82% of parents cite safety as #1 toy concern',
      desc: 'Our research of 123 urban parents in Hanoi and Ho Chi Minh City confirms what we already knew: safety is the top concern when buying toys online.',
      date: 'January 2026',
      color: '#F3EEFF',
    },
    {
      tag: 'Education',
      emoji: '🎓',
      title: 'LumiToy partners with local kindergartens for pilot program',
      desc: 'We have partnered with 5 kindergartens in Hanoi to pilot our AR educational toys in classroom settings. Early results show a 40% increase in engagement.',
      date: 'December 2025',
      color: '#FFF8E7',
    },
  ]

  return (
    <>
      <section className="about-hero">
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div className="hero-badge">📰 Latest News</div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>
            What's happening at LumiToy
          </h1>
          <p style={{ color: 'var(--lumi-gray)', fontSize: '1.1rem', lineHeight: 1.7 }}>
            Updates, milestones, and stories from our journey building Vietnam's best educational toy brand.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="news-grid">
          {news.map(n => (
            <div key={n.title} className="news-card">
              <div className="news-img" style={{ background: `linear-gradient(135deg, ${n.color}, white)` }}>
                <span>{n.emoji}</span>
              </div>
              <div className="news-content">
                <span className="news-tag">{n.tag}</span>
                <h3>{n.title}</h3>
                <p>{n.desc}</p>
                <div className="news-date">📅 {n.date}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
