import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });

      setMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-md">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}

        <h1 className="text-3xl font-extrabold text-blue-600 cursor-pointer">
          Krunal<span className="text-slate-900">.</span>
        </h1>

        {/* Desktop */}

        <ul className="hidden md:flex gap-10">

          {navItems.map((item) => (

            <li key={item.id}>

              <button
                onClick={() => scrollToSection(item.id)}
                className="text-slate-700 hover:text-blue-600 font-medium transition duration-300"
              >
                {item.name}
              </button>

            </li>

          ))}

        </ul>

        {/* Mobile */}

        <button
          className="md:hidden text-2xl text-slate-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {menuOpen && (

        <div className="md:hidden bg-white shadow-lg">

          <ul className="flex flex-col items-center py-6 gap-6">

            {navItems.map((item) => (

              <li key={item.id}>

                <button
                  onClick={() => scrollToSection(item.id)}
                  className="text-slate-700 hover:text-blue-600 text-lg"
                >
                  {item.name}
                </button>

              </li>

            ))}

          </ul>

        </div>

      )}

    </nav>
  );
}

export default Navbar;