import "./Sidebar.css";
import Category from "./Category/Category";
import Price from "./Price/Price";
import Colors from "./Colors/Colors";
const Sidebar = ({ handleChange, isSidebarOpen, closeSidebar }) => {
  return (
    <>
      <section className={`sidebar ${isSidebarOpen ? "active" : ""}`}>
        <div className="logo-container">
          <h1> 🛒</h1>
        </div>
        <Category handleChange={handleChange} />
        <Price handleChange={handleChange} />
        <Colors handleChange={handleChange} />
      </section>
      {isSidebarOpen && (
        <div className="sidebar-overlay" onClick={closeSidebar}></div>
      )}
    </>
  );
};
export default Sidebar;
