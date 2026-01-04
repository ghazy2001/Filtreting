import "./Nav.css";
import { FiHeart } from "react-icons/fi";
import {
  AiOutlineShoppingCart,
  AiOutlineUserAdd,
  AiOutlineMenu,
} from "react-icons/ai";

const Nav = ({ handleInputChange, query, handleSidebarToggle }) => {
  return (
    <nav>
      <div className="nav-container">
        <AiOutlineMenu
          className="nav-icons menu-icon"
          onClick={handleSidebarToggle}
        />
        <input
          className="search-input"
          type="text"
          onChange={handleInputChange}
          value={query}
          placeholder="Enter your search shoes."
        />
      </div>
      <div className="profile-container">
        <a href="#">
          <FiHeart className="nav-icons" />
        </a>
        <a href="#">
          <AiOutlineShoppingCart className="nav-icons" />
        </a>
        <a href="#">
          <AiOutlineUserAdd className="nav-icons" />
        </a>
      </div>
    </nav>
  );
};

export default Nav;
