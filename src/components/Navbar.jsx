import { NavLink } from "react-router-dom";
import { FaGem } from "react-icons/fa";

function Navbar() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center gap-2 text-2xl font-bold text-yellow-700"
          >
            <FaGem />
            Jewellery
          </NavLink>

          {/* Menu */}
          <nav>
            <ul className="flex gap-8 text-gray-700 font-medium">

              <li>
                <NavLink to="/">Home</NavLink>
              </li>

              <li>
                <NavLink to="/about">About</NavLink>
              </li>

              <li>
                <NavLink to="/products">Products</NavLink>
              </li>

              <li>
                <NavLink to="/gallery">Gallery</NavLink>
              </li>

              <li>
                <NavLink to="/showcase">Showcase</NavLink>
              </li>

              <li>
                <NavLink to="/portfolio">Portfolio</NavLink>
              </li>

              <li>
                <NavLink to="/services">Services</NavLink>
              </li>

              <li>
                <NavLink to="/contact">Contact</NavLink>
              </li>

            </ul>
          </nav>

        </div>

      </div>
    </header>
  );
}

export default Navbar;