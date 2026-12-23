import { Link, useNavigate, Navigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  // 1. Protect all pages inside Layout
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };
  return (
    <nav className="w-full bg-white">
      <div className="flex h-15 items-center justify-between container">
        <Link to="/home">
          <img
            src={
              "https://www.thepartfinder.ae/assets/website/pf-uae/images/logo.webp"
            }
            alt="Partfinder UAE"
            className="h-12.5 w-auto"
          />
        </Link>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleLogout}
            type="button"
            className="h-9.5 w-43.75 rounded-full bg-[#a3a3a3] text-sm font-semibold text-white hover:bg-[#8f8f8f] text-center  content-center"
          >
            Logout
          </button>
          <Link
            to={"/privacy"}
            className="h-9.5 w-43.75 rounded-full bg-[#e57124] text-sm font-semibold text-white hover:bg-[#cf631b] text-center  content-center"
          >
            Privacy
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
