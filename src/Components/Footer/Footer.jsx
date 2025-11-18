import React from "react";
import { IoIosArrowForward } from "react-icons/io";

const Footer = () => {
  return (
    <footer className="bg-zinc-100 py-10">
      {/* {column 1} */}
      <div className=" flex flex-wrap gap-y-12 max-w-[1200px] mx-auto px-20 ">
        <div className="flex-1 basis-[250px] ">
          <a href="#" className="text-3xl font-bold">
            {/* Gr<span className="text-orange-500 uppercase">o</span>cify */}
            Daily <span className="text-orange-500 uppercase">Basket</span>
          </a>
          <p className="text-zinc-600 mt-6 max-w-[350px]">
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy.
          </p>
          <p className="text-zinc-800 mt-6">2025 &copy; all Rights Reserved</p>
        </div>

        {/* {Column 2} */}
        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 text-2xl font-bold">Company</h5>
          </li>

          <li className="mt-6 ">
            <a href="#" className="text-zinc-800 mt-6 hover:text-orange-500">
              About
            </a>
          </li>

          <li className="mt-6">
            <a href="#" className="text-zinc-800 mt-6 hover:text-orange-500">
              FAQ
            </a>
          </li>
        </ul>

        {/* {Column3} */}
        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 text-2xl font-bold">Support</h5>
          </li>

          <li className="mt-6 ">
            <a href="#" className="text-zinc-800 mt-6 hover:text-orange-500">
              Support Center
            </a>
          </li>

          <li className="mt-6">
            <a href="#" className="text-zinc-800 mt-6 hover:text-orange-500">
              Feedback
            </a>
          </li>

          <li className="mt-6">
            <a href="#" className="text-zinc-800 mt-6 hover:text-orange-500">
              Contact us
            </a>
          </li>
        </ul>

        {/* {Column4} */}
        <div className="flex-1">
          <h5 className="text-zinc-800 text-2xl font-bold">Stay Connected</h5>

          <p className="text-zinc-600 mt-6 max-w-[250px]">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Unde,
            vitae.
          </p>
          <div className="flex p-1 mt-6 bg-white rounded-lg">
            <input
              type="email"
              name="email"
              id="email"
              autoComplete="off"
              placeholder="Email Address"
              className="h-[5vh] pl-4 flex-1 focus:outline-none"
            />
            <button className="bg-gradient-to-b from-orange-400 to-orange-500 p-2 rounded-lg text-white text-2xl hover:to-orange-600 cursor-pointer">
              <IoIosArrowForward />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
