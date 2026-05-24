import './globals.css'

export const metadata = {
  title: 'LumiToy — AR Educational Toys for Kids',
  description: 'Smart AR-integrated educational toys for children aged 4–8. Safe, certified, and fun.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="/" className="navbar-logo">
          🌟 Lumi<span>Toy</span>
        </a>
        <ul className="navbar-links">
          <li><a href="/">Products</a></li>
          <li><a href="/news">News</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="https://shopee.vn" target="_blank" rel="noopener noreferrer" className="navbar-cta">Buy Now 🛒</a></li>
        </ul>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">🌟 Lumi<span>Toy</span></div>
            <p>AR-integrated educational toys that make learning magical for children aged 4–8. Safe, certified, and loved by parents across Vietnam.</p>
            <div className="footer-socials">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-btn">📘</a>
              <a href="https://shopee.vn" target="_blank" rel="noopener noreferrer" className="social-btn">🛒</a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="social-btn">🎵</a>
              <a href="https://zalo.me" target="_blank" rel="noopener noreferrer" className="social-btn">💬</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Products</h4>
            <ul>
              <li><a href="/">Lumi Glooby Earth</a></li>
              <li><a href="/">Lumi Plugo Animals</a></li>
              <li><a href="/">Lumi Classics</a></li>
              <li><a href="/">Lumi Electronic</a></li>
              <li><a href="/">Lumi Tunes</a></li>
              <li><a href="/">Lumi Doctor Kit</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="/about">About Us</a></li>
              <li><a href="/news">News</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/about#team">Our Team</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Safety Certification</a></li>
              <li><a href="#">Return Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 LumiToy. All Rights Reserved.</p>
          <p>Made with ❤️ for curious kids everywhere</p>
        </div>
      </div>
    </footer>
  )
}
