import {
  searchIcon,
  heartSmallIcon,
  cartIcon,
  userIcon,
} from "../assets/icons";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

const Header = ({
  activePath = "/signup",
  cartCount = 2,
  onSearch,
  className = "",
}) => {
  const handleSearchSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const searchValue = formData.get("search");

    onSearch?.(searchValue);
  };

  return (
    <header className={`main-header ${className}`}>
      <div className="main-header__inner">
        <a href="/" className="main-header__logo">
          Exclusive
        </a>

        <nav className="main-header__nav" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = activePath === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                className={`main-header__nav-link ${
                  isActive ? "main-header__nav-link--active" : ""
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="main-header__actions">
          <form className="main-header__search" onSubmit={handleSearchSubmit}>
            <input
              type="search"
              name="search"
              className="main-header__search-input"
              placeholder="What are you looking for?"
              aria-label="Search products"
            />

            <button
              type="submit"
              className="main-header__search-button"
              aria-label="Search"
            >
              <img
                src={searchIcon}
                alt=""
                className="main-header__search-icon"
                aria-hidden="true"
              />
            </button>
          </form>

          <a
            href="/wishlist"
            className="main-header__icon-link"
            aria-label="Wishlist"
          >
            <img
              src={heartSmallIcon}
              alt=""
              className="main-header__icon"
              aria-hidden="true"
            />
          </a>

          <a
            href="/cart"
            className="main-header__icon-link main-header__cart-link"
            aria-label="Cart"
          >
            <img
              src={cartIcon}
              alt=""
              className="main-header__icon"
              aria-hidden="true"
            />

            {cartCount > 0 && (
              <span className="main-header__cart-count">{cartCount}</span>
            )}
          </a>

          <a
            href="/account"
            className="main-header__icon-link"
            aria-label="Account"
          >
            <img
              src={userIcon}
              alt=""
              className="main-header__icon"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;