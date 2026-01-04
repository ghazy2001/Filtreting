import "./Colors.css";
import Input from "../../components/Input";
const Colors = ({ handleChange }) => {
  return (
    <div>
      <h2 className="sidebar-title color-title">colors</h2>

      <label className="sidebar-label-container">
        <input type="radio" onChange={handleChange} value="" name="test3" />
        <span className="checkmark all"></span>all
      </label>
      <Input
        handleChange={handleChange}
        value="red"
        title="Red"
        name="test3"
        color="red"
      />
      <Input
        handleChange={handleChange}
        value="blue"
        title="Blue"
        name="test3"
        color="blue"
      />
      <Input
        handleChange={handleChange}
        value="green"
        title="Green"
        name="test3"
        color="green"
      />
      <Input
        handleChange={handleChange}
        value="yellow"
        title="Yellow"
        name="test3"
        color="yellow"
      />
      <label className="sidebar-label-container">
        <input
          type="radio"
          onChange={handleChange}
          value="white"
          name="test1"
        />
        <span
          className="checkmark"
          style={{ backgroundColor: "white", border: "2px solid black" }}
        ></span>
        white
      </label>
    </div>
  );
};

export default Colors;
