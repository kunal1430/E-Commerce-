import { cartMainSectionIcon } from "../assets/icons";

const CartMainSection = ({ className = "" }) => {
  return (
    <section className={`cart-main-section ${className}`}>
      <img
        src={cartMainSectionIcon}
        alt="Cart main section"
        className="cart-main-section__image"
      />
    </section>
  );
};

export default CartMainSection;