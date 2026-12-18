const Navbar = () => {
  return (
    <nav className="w-full bg-white">
      <div className="flex h-15 items-center justify-between container">
        <a href="/">
          <img
            src={
              "https://www.thepartfinder.ae/assets/website/pf-uae/images/logo.webp"
            }
            alt="Partfinder UAE"
            className="h-12.5 w-auto"
          />
        </a>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="h-9.5 w-43.75 rounded-full bg-[#a3a3a3] text-sm font-semibold text-white hover:bg-[#8f8f8f]"
          >
            Supplier Login
          </button>
          <button
            type="button"
            className="h-9.5 w-43.75 rounded-full bg-[#e57124] text-sm font-semibold text-white hover:bg-[#cf631b]"
          >
            Become a Supplier
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
