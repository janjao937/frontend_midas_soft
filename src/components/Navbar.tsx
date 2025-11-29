import "./Navbar.css"
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className="navbar">
      <div className="logo" onClick={() => navigate(`/`)}>LOGO</div>
    </div>
  );
};
export default Navbar;