import React from 'react';

export default function Footer({ data }) {
  if (!data) return null;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-about">
            <a href="/" className="site-logo" style={{ color: '#fff', marginBottom: '20px' }}>
              Masakin<span>.</span>
            </a>
            <p>{data.description}</p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Instagram">
                <i className="fab fa-instagram">IG</i>
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <i className="fab fa-facebook-f">FB</i>
              </a>
              <a href="#" className="social-link" aria-label="WhatsApp">
                <i className="fab fa-whatsapp">WA</i>
              </a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4>Navigasi</h4>
            <ul>
              {data.navLinks.map((link, idx) => (
                <li key={idx}><a href={link.url}>{link.name}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-links">
            <h4>Layanan</h4>
            <ul>
              {data.services.map((service, idx) => (
                <li key={idx}><a href="#">{service}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-links footer-newsletter">
            <h4>Newsletter</h4>
            <p style={{ marginBottom: '16px', fontSize: '13px' }}>Dapatkan penawaran eksklusif dan update menu terbaru kami.</p>
            <input type="email" placeholder="Alamat email Anda..." />
            <button className="btn btn-accent" style={{ width: '100%', padding: '10px' }}>Subscribe</button>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Masakin Catering. Seluruh Hak Cipta Dilindungi.</p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#">Kebijakan Privasi</a>
            <a href="#">Syarat Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}


