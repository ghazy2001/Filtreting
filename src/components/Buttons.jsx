const buttons = ({ oncClickHandler, value, title }) => {
  return (
    <button onClick={oncClickHandler} value={value} className="btns">
      {title}{" "}
    </button>
  );
};

export default buttons;
