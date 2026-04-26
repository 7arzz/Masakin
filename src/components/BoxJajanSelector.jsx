import { useState } from "react";

export default function BoxJajanSelector({ data, addToCart }) {
  return (
    <div className="menu-grid stagger">
      {data.map((item) => (
        <ItemCard key={item.id} item={item} addToCart={addToCart} />
      ))}
    </div>
  );
}

function ItemCard({ item, addToCart }) {
  const [qty, setQty] = useState(1);

  return (
    <div className="menu-card reveal">
      {item.tag && (
        <div className={`card-badge ${item.tag === 'Exclusive' ? 'card-badge-new' : ''}`}>
          {item.tag}
        </div>
      )}
      
      <div className="card-img-wrapper">
        <img src={item.image} alt={item.name} loading="lazy" />
      </div>

      <div className="card-body">
        <div className="card-header">
          <h3>{item.name}</h3>
          <div className="card-price">Rp {item.price.toLocaleString('id-ID')}</div>
        </div>

        <div className="card-rating">
          <div className="card-rating-stars">
            {"★".repeat(Math.floor(item.rating))}{"☆".repeat(5 - Math.floor(item.rating))}
          </div>
          <div className="card-rating-count">({item.ratingCount})</div>
        </div>

        <p className="card-desc">{item.description}</p>

        <ul className="card-isi">
          {item.isi.map((i, idx) => (
            <li key={idx}>{i}</li>
          ))}
        </ul>

        <div className="card-divider"></div>

        <div className="card-footer">
          <div className="qty-control">
            <button 
              className="qty-btn" 
              onClick={() => setQty(Math.max(1, qty - 1))} 
              disabled={qty <= 1}
              aria-label="Kurangi"
            >
              −
            </button>
            <span className="qty-val">{qty}</span>
            <button className="qty-btn" onClick={() => setQty(qty + 1)} aria-label="Tambah">+</button>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => {
              addToCart({ ...item, qty, type: 'snack' });
              setQty(1);
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Pesan
          </button>
        </div>
      </div>
    </div>
  );
}



