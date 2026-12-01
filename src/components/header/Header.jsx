import { IoSettingsOutline } from "react-icons/io5";
import logo from "../../assets/yeahub-icon.jpg";
import "./header.scss";
import Home from "../../Home";

const Header = () => {
  return (
    <nav className="navigation">
      <img className="navigation__icon" src={logo} alt="YeaHub"></img>
      <IoSettingsOutline />

      <div className="navigation__actions">
        <img
          className="navigation__profile"
          src="/src/assets/profile-icon.jpg"
        ></img>
      </div>
    </nav>
  );
};

export default Header;
