'use client'
import { useState } from 'react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section className="about-hero">
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div className="hero-badge">💬 Get in Touch</div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>
            We'd love to hear from you
          </h1>
          <p style={{ color: 'var(--lumi-gray)', fontSize: '1.1rem', lineHeight: 1.7 }}>
            Questions about a product? Want to stock LumiToy in your school or store? Drop us a message.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p>Our team is available Monday–Saturday, 8am–6pm. We typically respond within 24 hours.</p>
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h4>Address</h4>
                <p>15 Nguyễn Trãi, Thanh Xuân, Hà Nội</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div>
                <h4>Email</h4>
                <p><a href="mailto:hello@lumitoy.vn">hello@lumitoy.vn</a></p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📱</div>
              <div>
                <h4>Phone / Zalo</h4>
                <p><a href="tel:+84912345678">+84 912 345 678</a></p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🛒</div>
              <div>
                <h4>Shop Online</h4>
                <p>Shopee · Lazada · TikTok Shop</p>
              </div>
            </div>

            <div style={{ marginTop: '2.5rem', background: 'var(--lumi-light)', borderRadius: '16px', padding: '1.5rem' }}>
              <h4 style={{ fontWeight: 800, marginBottom: '0.8rem' }}>🏫 Schools & Wholesale</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--lumi-gray)', lineHeight: 1.7 }}>
                Interested in LumiToy for your school, kindergarten, or retail store? We offer bulk pricing and educational packages. Reach out and we'll set up a call.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Message sent!</h3>
                <p style={{ color: 'var(--lumi-gray)' }}>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }) }} className="btn-primary" style={{ marginTop: '1.5rem' }}>
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1.5rem' }}>Send us a message</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input required placeholder="Nguyen Van A" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Phone / Zalo</label>
                      <input placeholder="+84 xxx xxx xxx" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input required type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <select value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}>
                      <option value="">Select a topic...</option>
                      <option>Product Question</option>
                      <option>Order / Shipping</option>
                      <option>School / Wholesale Enquiry</option>
                      <option>Partnership</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Message *</label>
                    <textarea required placeholder="Tell us how we can help..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}>
                    Send Message 🚀
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
