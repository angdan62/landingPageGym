export const DropDownMenu = ({ toggleMenu }) => {
  return (
    <button
      className=" h-8 w-8 cursor-pointer hover:bg-gray-200 rounded-b-sm dark:hover:bg-gray-700 md:hidden"
      onClick={toggleMenu}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-gray-700 dark:text-gray-200"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 6h16M4 12h16M4 18h16"
        />
      </svg>
    </button>
  );
};
