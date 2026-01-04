import "./Recommended.css";
import Buttons from "../components/Buttons";
const Recommended = ({ handleClick }) => {
  return (
    <div>
      <h2 className="recommended-title">Recommended</h2>
      <div className="recommended-flex">
        <Buttons oncClickHandler={handleClick} value="" title="All Products" />
        <Buttons oncClickHandler={handleClick} value="Nike" title="Nike" />
        <Buttons oncClickHandler={handleClick} value="Adidas" title="Adidas" />
        <Buttons oncClickHandler={handleClick} value="Puma" title="Puma" />
        <Buttons oncClickHandler={handleClick} value="Vans" title="Vans" />
      </div>
    </div>
  );
};

export default Recommended;
