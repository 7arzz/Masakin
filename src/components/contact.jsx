import React, { useState } from "react";

export default function Contact({ data }) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!data) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, you would send the data to a server here
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-title reveal">
          <span className="section-eyebrow">{data.eyebrow}</span>
          <h2>
            {data.title.split("Istimewa")[0]}
            <em>Istimewa</em>
            {data.title.split("Istimewa")[1]}
          </h2>
          <div className="divider"></div>
          <p>{data.description}</p>
        </div>

        <div className="contact-premium-grid">
          <div className="contact-sidebar reveal">
            <div className="contact-card-premium">
              <div className="premium-tag">Official Office</div>
              <h3>{data.officeName}</h3>
              <p>{data.officeDescription}</p>

              <div className="contact-items-list">
                <div className="contact-item-detail">
                  <span className="item-icon">📍</span>
                  <div>
                    <strong>Alamat</strong>
                    <p>{data.address}</p>
                  </div>
                </div>
                <div className="contact-item-detail">
                  <span className="item-icon">📱</span>
                  <div>
                    <strong>WhatsApp Office</strong>
                    <p>{data.phone}</p>
                  </div>
                </div>
                <div className="contact-item-detail">
                  <span className="item-icon">✉️</span>
                  <div>
                    <strong>Email Business</strong>
                    <p>{data.email}</p>
                  </div>
                </div>
              </div>

              <div className="contact-social-pills">
                {data.socials.map((social, idx) => (
                  <a key={idx} href="#" className="social-pill">
                    {social}
                  </a>
                ))}
              </div>
            </div>

            <div
              className="contact-map-preview reveal"
              style={{ animationDelay: "0.1s" }}
            >
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800"
                alt="Location"
              />
              <div className="map-overlay">
                <div className="map-pin">📍</div>
                <span>Buka di Google Maps</span>
              </div>
            </div>
          </div>

          <div
            className="contact-main reveal"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="contact-form-premium">
              {isSubmitted ? (
                <div className="success-state">
                  <div className="success-icon">✨</div>
                  <h3>Terima Kasih!</h3>
                  <p>
                    Pesan Anda telah kami terima. Konsultan kami akan
                    menghubungi Anda melalui email atau WhatsApp dalam waktu
                    kurang dari 24 jam.
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <>
                  <div className="form-header">
                    <h4>Kirim Pesan</h4>
                    <p>
                      Isi formulir di bawah ini dan kami akan segera kembali
                      kepada Anda.
                    </p>
                  </div>
                  <form className="modern-form" onSubmit={handleSubmit}>
                    <div className="form-grid">
                      <div className="input-field">
                        <label>Nama Lengkap</label>
                        <input
                          type="text"
                          placeholder="Budi Santoso"
                          required
                        />
                      </div>
                      <div className="input-field">
                        <label>Email</label>
                        <input
                          type="email"
                          placeholder="budi@email.com"
                          required
                        />
                      </div>
                      <div className="input-field">
                        <label>Nomor WhatsApp</label>
                        <input type="tel" placeholder="0812xxxx" required />
                      </div>
                      <div className="input-field">
                        <label>Jenis Acara</label>
                        <select required>
                          <option value="">Pilih Acara</option>
                          <option value="wedding">Wedding</option>
                          <option value="corporate">Corporate</option>
                          <option value="social">Social Event</option>
                          <option value="lainnya">Lainnya</option>
                        </select>
                      </div>
                    </div>
                    <div className="input-field full">
                      <label>Pesan Anda</label>
                      <textarea
                        rows="4"
                        placeholder="Ceritakan detail acara Anda..."
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary btn-full">
                      Kirim Penawaran
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
