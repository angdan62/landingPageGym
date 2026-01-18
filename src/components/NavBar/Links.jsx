import clsx from "clsx";

export const Links = ({ isMenuOpen }) => {
  return (
    <section
      className={clsx(
        "",
        "bg-gray-50 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
        "transition-all duration-300 ease-in-out",
        {
          "opacity-100 translate-y-0 pointer-events-auto": isMenuOpen,
          "opacity-0 -translate-y-2 pointer-events-none hidden": !isMenuOpen,
        }
      )}
    >
      <ul className="flex flex-col items-center md:flex-row gap-4 md:gap-8 p-4 md:p-0 font-bold">
        <li className="hover:bg-gray-100 py-1 dark:hover:text-gray-800">
          <a href="/">Inicio</a>
        </li>
        <li className="hover:bg-gray-100 py-1 dark:hover:text-gray-800">
          <a href="/servicios">Servicios</a>
        </li>
        <li className="hover:bg-gray-100 py-1 dark:hover:text-gray-800">
          <a href="/acerca">Acerca</a>
        </li>
        <li className="hover:bg-gray-100 py-1 dark:hover:text-gray-800">
          <a href="/contacto">Contacto</a>
        </li>
      </ul>
    </section>
  );
};
