import { useMemo, useState } from "react";

import {
  cartCancelIcon,
  monitorCartSmallIcon,
  dropDownSmallIcon,
  dropUpSmallIcon,
} from "../assets/icons";

const CartSection = ({
  productName = "LCD Monitor",
  productImage = monitorCartSmallIcon,
  price = 650,
  initialQuantity = 1,
  minQuantity = 1,
  maxQuantity = 99,
  onRemove,
  onQuantityChange,
  className = "",
}) => {
  const [quantity, setQuantity] = useState(initialQuantity);

  const subtotal = useMemo(() => price * quantity, [price, quantity]);

  const handleIncrease = () => {
    setQuantity((currentQuantity) => {
      const nextQuantity = Math.min(currentQuantity + 1, maxQuantity);
      onQuantityChange?.(nextQuantity);
      return nextQuantity;
    });
  };

  const handleDecrease = () => {
    setQuantity((currentQuantity) => {
      const nextQuantity = Math.max(currentQuantity - 1, minQuantity);
      onQuantityChange?.(nextQuantity);
      return nextQuantity;
    });
  };

  const formattedQuantity = String(quantity).padStart(2, "0");

  return (
    <section className={`cart-section ${className}`}>
      <div className="cart-section__product">
        <div className="cart-section__image-wrapper">
          <button
            type="button"
            className="cart-section__remove-button"
            aria-label={`Remove ${productName}`}
            onClick={onRemove}
          >
            <img
              src={cartCancelIcon}
              alt=""
              className="cart-section__remove-icon"
            />
          </button>

          <img
            src={productImage}
            alt={productName}
            className="cart-section__product-image"
          />
        </div>

        <span className="cart-section__product-name">{productName}</span>
      </div>

      <div className="cart-section__price">${price}</div>

      <div className="cart-section__quantity-control">
        <span className="cart-section__quantity-value">
          {formattedQuantity}
        </span>

        <div className="cart-section__quantity-buttons">
          <button
            type="button"
            className="cart-section__quantity-button"
            aria-label="Increase quantity"
            onClick={handleIncrease}
            disabled={quantity >= maxQuantity}
          >
            <img
              src={dropUpSmallIcon}
              alt=""
              className="cart-section__quantity-icon"
            />
          </button>

          <button
            type="button"
            className="cart-section__quantity-button"
            aria-label="Decrease quantity"
            onClick={handleDecrease}
            disabled={quantity <= minQuantity}
          >
            <img
              src={dropDownSmallIcon}
              alt=""
              className="cart-section__quantity-icon"
            />
          </button>
        </div>
      </div>

      <div className="cart-section__subtotal">${subtotal}</div>
    </section>
  );
};

export default CartSection;
``