import { useState } from "react";

export default function Cart({ cart, isOpen, onClose, removeFromCart, wa }) {
  const [note, setNote] = useState("");
  const [date, setDate] = useState("");

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const deliveryFee = subtotal > 0 ? 15000 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    if (!date) {
      alert("Silakan pilih tanggal pengiriman.");
      return;
    }

    const items = cart
      .map(
        (item) =>
          `- ${item.name} (${item.qty} pcs) - Rp ${(item.price * item.qty).toLocaleString("id-ID")}`,
      )
      .join("\n");

    const message = `Halo Masakin! Saya ingin memesan:\n\n${items}\n\nSubtotal: Rp ${subtotal.toLocaleString("id-ID")}\nOngkir: Rp ${deliveryFee.toLocaleString("id-ID")}\nTotal: Rp ${total.toLocaleString("id-ID")}\nTanggal Pengiriman: ${date}\nCatatan: ${note || "-"}\n\nTerima kasih.`;

    const url = `https://wa.me/${wa}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <>
      <div
        className={`cart-drawer-overlay ${isOpen ? "active" : ""}`}
        onClick={onClose}
      />

      <div className={`cart-drawer-panel ${isOpen ? "active" : ""}`}>
        <div className="cart-drawer-header">
          <h3>Keranjang Belanja</h3>
          <button className="cart-close" onClick={onClose} aria-label="Tutup">
            ✕
          </button>
        </div>

        <div className="cart-drawer-body">
          {cart.length === 0 ? (
            <div className="cart-empty reveal">
              <div className="cart-empty-icon">🛍️</div>
              <p>Keranjang Anda masih kosong.</p>
              <button
                className="btn btn-ghost"
                style={{ marginTop: "12px" }}
                onClick={onClose}
              >
                Mulai Belanja
              </button>
            </div>
          ) : (
            <div className="stagger">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.type}`}
                  className="cart-item-modern reveal"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                  />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p>
                      {item.qty} x Rp {item.price.toLocaleString("id-ID")}
                    </p>
                    <div className="cart-item-actions">
                      <span className="cart-item-price">
                        Rp {(item.price * item.qty).toLocaleString("id-ID")}
                      </span>
                      <button
                        style={{
                          background: "none",
                          border: "none",
                          color: "#ff4444",
                          cursor: "pointer",
                          fontSize: "13px",
                          fontWeight: 600,
                        }}
                        onClick={() => removeFromCart(item.id, item.type)}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer fade-in">
            <div className="input-group">
              <label>Tanggal Pengiriman</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div className="input-group">
              <label>Catatan Tambahan</label>
              <textarea
                placeholder="Contoh: Tanpa pedas, atau detail alamat..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <div style={{ marginTop: "24px" }}>
              <div className="cart-summary-row">
                <span className="text-muted">Subtotal</span>
                <span>Rp {subtotal.toLocaleString("id-ID")}</span>
              </div>
              <div className="cart-summary-row">
                <span className="text-muted">Ongkos Kirim</span>
                <span>Rp {deliveryFee.toLocaleString("id-ID")}</span>
              </div>
              <div className="cart-summary-row total">
                <span>Total Bayar</span>
                <span>Rp {total.toLocaleString("id-ID")}</span>
              </div>
            </div>

            <button
              className="btn btn-primary"
              style={{ width: "100%", marginTop: "24px" }}
              onClick={handleCheckout}
            >
              Lanjutkan ke WhatsApp
            </button>
          </div>
        )}
      </div>
    </>
  );
}
