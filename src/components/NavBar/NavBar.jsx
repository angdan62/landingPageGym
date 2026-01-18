import { useState } from "react";
import { DropDownMenu, Links,ThemeToggle } from "./index.js";

export const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(prev => !prev);

  return (
    <>
      <nav
        aria-label="Navegación principal"
        className="w-full h-16 flex items-center justify-between px-8
        bg-gray-50 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
      >
        {/* Logo */}
        <h2 className="font-bold">Nexus Fit Studio</h2>

        {/* Links Desktop */}
        <div className="hidden md:block">
          <Links isMenuOpen />
        </div>

        {/* Controles */}
        <section className="flex gap-4 items-center">
          {/* Dropdown solo mobile */}
          <div className="md:hidden">
            <DropDownMenu toggleMenu={toggleMenu} />
          </div>

          {/* Theme toggle SIEMPRE visible */}
          <ThemeToggle />
        </section>
      </nav>

      {/* Links Mobile */}
      <div className="md:hidden">
        <Links isMenuOpen={isMenuOpen} />
      </div>
    </>
  );
};
