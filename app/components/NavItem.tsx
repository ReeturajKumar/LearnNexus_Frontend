import Link from "next/link";
import React from "react";

const navItemsData = [
  { name: "Home", url: "/" },
  { name: "Courses", url: "/courses" },
  { name: "About", url: "/about" },
  { name: "Policy", url: "/policy" },
];

type Props = {
  activeItem: number;
  isMobile: boolean;
  isHeaderActive?: boolean;
};

const NavItem: React.FC<Props> = ({ activeItem, isMobile, isHeaderActive = true }) => {
  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden min-[768px]:flex items-center space-x-3 min-[768px]:space-x-4 lg:space-x-8 font-sans">
        {navItemsData.map((item, index) => (
          <Link href={item.url} key={index} passHref>
            <span
              className={`text-[15px] lg:text-[16px] font-semibold cursor-pointer transition-all duration-200 ease-in-out relative py-1 ${
                activeItem === index
                  ? "text-brand-sage font-bold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2.5px] after:bg-brand-sage after:rounded-full"
                  : isHeaderActive
                  ? "text-slate-custom hover:text-black"
                  : "text-gray-200 hover:text-white"
              }`}
            >
              {item.name}
            </span>
          </Link>
        ))}
      </nav>

      {/* Mobile Navigation */}
      {isMobile && (
        <div className="flex flex-col space-y-2 mt-8 font-sans w-full">
          {navItemsData.map((item, index) => (
            <Link href={item.url} key={index} passHref>
              <span
                className={`block w-full py-3 px-4 rounded-xl text-[16px] font-medium transition-all duration-200 ${
                  activeItem === index
                    ? "bg-brand-sage text-white font-bold"
                    : "text-slate-custom hover:bg-gray-100"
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
