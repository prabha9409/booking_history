const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm w-100">
      <div className="container-fluid px-4">
        <span className="navbar-brand fw-bold text-success mb-0">
          <i className="bi bi-house-heart-fill me-2"></i>
          Aja's Home Buddy 
        </span>

        <div className="ms-auto d-flex align-items-center gap-3 gap-md-4 flex-wrap">
          <span className="cursor-pointer">Home</span>
          <span className="cursor-pointer">Find Helpers</span>
          <span className="cursor-pointer">Dashboard</span>
          <span className="text-success fw-semibold">Bookings</span>

          <i className="bi bi-bell fs-5"></i>
          <button className="btn btn-success btn-sm">Sign In</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

