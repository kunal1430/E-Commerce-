const CartTotal = ({
  title = "Cart Total",
  subtotal = "$1750",
  shipping = "Free",
  total = "$1750",
  buttonText = "Proceed to checkout",
  onCheckoutClick,
  className = "",
}) => {
  return (
    <section className={`cart-total ${className}`}>
      <h2 className="cart-total__title">{title}</h2>

      <div className="cart-total__content">
        <div className="cart-total__row">
          <span>Subtotal:</span>
          <span>{subtotal}</span>
        </div>

        <div className="cart-total__divider" />

        <div className="cart-total__row">
          <span>Shipping:</span>
          <span>{shipping}</span>
        </div>

        <div className="cart-total__divider" />

        <div className="cart-total__row">
          <span>Total:</span>
          <span>{total}</span>
        </div>
      </div>

      <button
        type="button"
        className="cart-total__button"
        onClick={onCheckoutClick}
      >
        {buttonText}
      </button>
    </section>
  );
};

export default CartTotal;