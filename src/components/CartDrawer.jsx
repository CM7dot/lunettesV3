import "./CartDrawer.css";
import { FiMinus, FiPlus, FiShoppingBag, FiTrash2, FiX } from "react-icons/fi";

function CartDrawer({ isOpen, cartItems, onClose, onRemove, onDecrease, onAdd }) {
  const totalPrice = cartItems.reduce(
    (total, item) => total + Number.parseInt(item.price, 10) * item.quantity,
    0
  );

  return (
    <>
      <div
        className={`cart-drawer-overlay ${isOpen ? "show" : ""}`}
        onClick={onClose}
      />

      <aside className={`cart-drawer ${isOpen ? "open" : ""}`}>
        <div className="cart-drawer-header">
          <div>
            <span className="cart-drawer-subtitle">Mon panier</span>
            <h2>Vos lunettes</h2>
          </div>

          <button className="cart-close-btn" onClick={onClose} aria-label="Fermer le panier">
            <FiX />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty-state">
            <div className="cart-empty-icon">
              <FiShoppingBag />
            </div>
            <h3>Votre panier est vide</h3>
            <p>Ajoutez vos paires préférées pour les retrouver ici.</p>
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <article className="cart-item" key={item.name}>
                  <img src={item.image} alt={item.name} className="cart-item-image" />

                  <div className="cart-item-content">
                    <div className="cart-item-top">
                      <div>
                        <h3>{item.name}</h3>
                        <p>{item.price}</p>
                      </div>

                      <button
                        className="cart-remove-btn"
                        onClick={() => onRemove(item.name)}
                        aria-label={`Supprimer ${item.name}`}
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                    <div className="cart-item-actions">
                      <div className="cart-quantity-box">
                        <button
                          onClick={() => onDecrease(item.name)}
                          aria-label={`Retirer une unité de ${item.name}`}
                        >
                          <FiMinus />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => onAdd(item)}
                          aria-label={`Ajouter une unité de ${item.name}`}
                        >
                          <FiPlus />
                        </button>
                      </div>

                      <strong>{Number.parseInt(item.price, 10) * item.quantity}€</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total-row">
                <span>Total</span>
                <strong>{totalPrice}€</strong>
              </div>
              <button className="cart-checkout-btn">Commander</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

export default CartDrawer;
