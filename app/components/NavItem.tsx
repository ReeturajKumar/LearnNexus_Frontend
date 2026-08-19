import Link from "next/link";
import React from "react";

export const navItemsData = [
  { name: "Home", url: "/" },
  { name: "Courses", url: "/courses" },
  { name: "About", url: "/about" },
  { name: "Policy", url: "/policy" },
];

type Props = {
  activeItem: number;
  isMobile: boolean;
};

const NavItem: React.FC<Props> = ({ activeItem, isMobile }) => {
  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-8 font-poppins">
        {navItemsData.map((item, index) => (
          <Link href={item.url} key={index} passHref>
            <span
              className={`text-[15px] lg:text-[16px] font-medium cursor-pointer transition-colors duration-250 ease-in-out ${
                activeItem === index
                  ? "text-white font-semibold"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {item.name}
            </span>
          </Link>
        ))}
      </nav>

      {/* Mobile Navigation */}
      {isMobile && (
        <div className="flex flex-col space-y-2 mt-8 font-poppins w-full">
          {navItemsData.map((item, index) => (
            <Link href={item.url} key={index} passHref>
              <span
                className={`block w-full py-3 px-4 rounded-xl text-[16px] font-medium transition-all duration-200 ${
                  activeItem === index
                    ? "bg-white text-black font-semibold"
                    : "text-gray-300 hover:bg-gray-800"
                }`}
              >
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default NavItem;
