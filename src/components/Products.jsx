import "./Products.css";
import { useEffect, useRef, useState } from "react";

function Products({ onAddToCart }) {
  const [toast, setToast] = useState(null);
  const toastTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const sunglasses = [
    {
      name: "Lunettes Soléa",
      price: "119€",
      image:
        "https://sspark.genspark.ai/cfimages?u1=3E%2FyyyqyANnvFCdDr8RoKmEc2y4aEtpGiv7d5ZKZOPHnhG%2FHH4q7hAm%2F23tyu5mnRxs9hE%2FTK9LaQ0F0WdL3MyF7HaIeFw%3D%3D&u2=P41w9YzY0V1bv8FP&width=2560",
      category: "Soleil",
    },
    {
      name: "Lunettes Romy",
      price: "149€",
      image:
        "https://sspark.genspark.ai/cfimages?u1=KBukIC9doNNZtbCly6F9tGYnUxi8ibHv8zwbNZUFMkeF46p6eFDNmvRaiV8O2LPd4ZseJCM3KWc7vx4mJZVs2sFsFidyZeHUljroyb44Iz4MH%2F2MOVfq%2BOltpGqEbTb1d95TDHDmHZIFwYp1Si1gvW0HVBvF%2Ftmmg7LZPUtHhtBDCBoQOxs%3D&u2=s5jB4JNy3G2Z2M11&width=2560",
      category: "Soleil",
    },
    {
      name: "Lunettes Pamela",
      price: "109€",
      image:
        "https://sspark.genspark.ai/cfimages?u1=zWtXUmFgv7C3G40KN6qYWywnNqYZ4Y6M%2FRyY2n6U%2BButIkYReTI6F%2FoTlcDr1nIECxGHf09NfuNBQCMm71SKJC07Ay9%2Bbwv7BcNrreWdefJlYq38tU8dffxtL1g0AbcWrnnUudx1ATVXjNAZvYJtg7XixT9T14o%3D&u2=WhWFFIJHZ8zjNYUY&width=2560",
      category: "Soleil",
    },
    {
      name: "Lunettes Guess Aura",
      price: "169€",
      image:
        "https://sspark.genspark.ai/cfimages?u1=HtdGc8%2BdrrVIwXQZMTljHkxx73Facga7r4QqU5YfS7B7pWrCpl5SeWjyUQORwIwsbFNOPDT7WL19fGw7g6S6BNcA3gZyUhQauoMctvSVzVyNuhp7Bv0D7yCJ8oJoYb%2F83zgjZgIOLQ%3D%3D&u2=w5lySRrSKk1OyEJy&width=2560",
      category: "Soleil",
    },
  ];

  const eyeglasses = [
    {
      name: "Lunettes Eveuss",
      price: "89€",
      image:
        "https://originel-eyewear.com/cdn/shop/files/EVEUSS_LUNETTE_DE_VUE_FEMME_ORIGINEL_750x.jpg?v=1690365406",
      category: "Vue",
    },
    {
      name: "Lunettes Mase",
      price: "129€",
      image:
        "https://originel-eyewear.com/cdn/shop/files/originel-eyewear-france-lunette-de-vue-femme-original-moderne-essayage-virtuel_550x.jpg?v=1694164884",
      category: "Vue",
    },
    {
      name: "Lunettes Canthal",
      price: "199€",
      image:
        "https://originel-eyewear.com/cdn/shop/files/originel-eyewear-france-lunette-de-vue-ecaille-combinee-noir-blanc-moderne-tendance_1445x.jpg?v=1694168552",
      category: "Vue",
    },
    {
      name: "Lunettes Cleare",
      price: "250€",
      image:
        "https://originel-eyewear.com/cdn/shop/files/ORIGINEL_EYEWEAR_FRANCE_LUNETTE_DE_VUE_TRANSPARENTE_TENDANCE_550x.jpg?v=1694103586",
      category: "Vue",
    },
  ];

  const handleBuy = (product) => {
    onAddToCart(product);
    setToast(`✓ ${product.name} ajouté au panier !`);

    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }

    toastTimeoutRef.current = setTimeout(() => setToast(null), 2800);
  };

  const scrollToCategory = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const renderCards = (products) =>
    products.map((product, index) => (
      <div
        className="product-card"
        key={product.name}
        style={{ animationDelay: `${index * 0.12}s` }}
      >
        <div className="product-img-wrapper">
          <img src={product.image} alt={product.name} />
        </div>
        <span className="product-tag">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="product-price">{product.price}</p>
        <button onClick={() => handleBuy(product)}>Ajouter au panier</button>
      </div>
    ));

  return (
    <section className="products" id="produits">
      <div className="products-header" id="nouveautes">
        <span className="products-kicker">Nouveautés</span>
        <h2>Nos collections lunettes</h2>
        <p>
          Une sélection élégante de lunettes de soleil et de lunettes de vue,
          pensée pour garder la même identité visuelle chic, douce et féminine.
        </p>

        <div className="products-shortcuts">
          <button onClick={() => scrollToCategory("lunettes-soleil")}>
            Voir les solaires
          </button>
          <button onClick={() => scrollToCategory("lunettes-vue")}>
            Voir les lunettes de vue
          </button>
        </div>
      </div>

      <div className="product-section" id="lunettes-soleil">
        <div className="section-heading">
          <span className="section-kicker">Collection</span>
          <h3>Lunettes de soleil</h3>
        </div>
        <div className="product-grid">{renderCards(sunglasses)}</div>
      </div>

      <div className="product-section" id="lunettes-vue">
        <div className="section-heading">
          <span className="section-kicker">Collection</span>
          <h3>Lunettes de vue</h3>
        </div>
        <div className="product-grid">{renderCards(eyeglasses)}</div>
      </div>

      <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    </section>
  );
}

export default Products;
