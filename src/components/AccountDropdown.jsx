import { accountDropdownIcon } from "../assets/icons";
const AccountDropdown = ({ className = "" }) => {
  return (
    <div className={`account-dropdown ${className}`}>
      <img
        src={accountDropdownIcon}
        alt="Account dropdown menu"
        className="account-dropdown__image"
      />
    </div>
  );
};

export default AccountDropdown;