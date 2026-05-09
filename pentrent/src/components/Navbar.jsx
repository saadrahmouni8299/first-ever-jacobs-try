const Navbar = () => {
  return (
    <nav>
      <div className="nav-top">
        <div className="nav-email">✉ info@PENTRENT.ma</div>
        <a href="#" className="logo">
          <div className="logo-icon">PR</div>
          <div className="logo-text">PENT<span>RENT</span></div>
        </a>
        <div className="nav-search">
          <input type="text" placeholder="search…" />
          <button>⌕</button>
        </div>
      </div>
      <div className="nav-links">
        <a href="#about">About Us</a>
        <a href="#discover">Discover</a>
        <a href="#listings">Rent</a>
        <a href="#contact">Location</a>
      </div>
    </nav>
  );
};

export default Navbar;