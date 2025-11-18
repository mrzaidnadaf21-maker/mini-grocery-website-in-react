import React, { useEffect, useState } from "react";
// import { FaHeart } from "react-icons/fa6";
import { GoHeartFill } from "react-icons/go";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import { TbMenu2 } from "react-icons/tb";
import { RxCross2 } from "react-icons/rx";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const [isScrolled, setIsscrolled] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsscrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`backdrop-blur-lg bg-white/30 top-0 right-0 left-0 fixed z-50 ${
        isScrolled ? "drop-shadow-[0_4px_25px_rgba(0,0,0,0.8)]" : ""
      }`}
    >
      <nav className="max-w-[1200px] mx-auto md:h-[14vh] h-[12vh] items-center px-10 flex justify-between">
        {/* {logo} */}
        <Link to="/" className="text-3xl font-bold">
          {/* Gr<span className="text-orange-500 uppercase">o</span>cify */}
          Daily <span className="text-orange-500 uppercase">Basket</span>
        </Link>

        {/* { Desktop Menu} */}
        <ul className="md:flex items-center gap-x-11 hidden ">
          <li>
            <Link
              to="/"
              className="font-semibold tracking-wider text-orange-500"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/allproducts"
              className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
            >
              Our Product
            </Link>
          </li>

          <li>
            <Link
              to="/process"
              className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
            >
              Process
            </Link>
          </li>

          <li>
            <Link
              to="/testimonials"
              className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
            >
              Testimonials
            </Link>
          </li>
        </ul>

        {/* {Nav action} */}
        <div className="flex items-center gap-x-5 ">
          {/* {input field} */}

          <div className="md:flex p-1 border-2 border-orange-500 rounded-full hidden">
            <input
              className="flex-1 h-[5vh] p-3 focus:outline-none mt-1"
              type="text"
              name="text"
              id="text"
              placeholder="Search..."
              autoComplete="off"
            />
            <button className="bg-gradient-to-b from-red-600 to-orange-500 text-white w-10 h-10 flex items-center justify-center rounded-full text-xl">
              <IoSearch />
            </button>
          </div>

          <a href="" className="text-zinc-800 text-2xl ">
            <GoHeartFill />
          </a>

          <a href="" className="text-zinc-800 text-2xl ">
            <HiMiniShoppingBag />
          </a>

          {/* {hamburger} */}
          <button onClick={toggleMenu} className="md:hidden cursor-pointer">
            {showMenu ? <RxCross2 size={30} /> : <TbMenu2 size={30} />}
          </button>
        </div>

        {/* {Mobile Menu} */}
        <ul
          className={`flex flex-col gap-y-13 mt-10 shadow-xl  bg-black backdrop-blur-xl rounded-xl p-10 items-center gap-x-11 md:hidden absolute top-10 -left-full transform -translate-x-1/2 transition-all duration-600 ${
            showMenu ? "left-1/2" : ""
          }`}
        >
          <li>
            <Link
              to="/"
              className="font-semibold tracking-wider text-orange-500"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/allproducts"
              className="font-semibold tracking-wider text-white hover:text-orange-500"
            >
              Our Product
            </Link>
          </li>

          <li>
            <Link
              to="/process"
              className="font-semibold tracking-wider text-white hover:text-orange-500"
            >
              Process
            </Link>
          </li>

          <li>
            <Link
              to="/testimonials"
              className="font-semibold tracking-wider text-white hover:text-orange-500"
            >
              Testimonials
            </Link>
          </li>

          <li className="flex p-1 border-2 border-orange-500 rounded-full md:hidden text-white">
            <input
              className="flex-1 h-[5vh] p-3 focus:outline-none mt-1"
              type="text"
              name="text"
              id="text"
              placeholder="Search..."
              autoComplete="off"
            />
            <button className="bg-gradient-to-b from-red-600 to-orange-500 text-white w-10 h-10 flex items-center justify-center rounded-full text-xl">
              <IoSearch />
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
