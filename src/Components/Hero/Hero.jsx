import React from "react";
import Grocery from "../../assets/grocery.png";
import Button from "../Button/Button";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="min-h-screen max-w-[1200px] mx-auto px-10 flex md:flex-row flex-col items-center md:pt-25 pt-25"
    >
      {/* {Hero content} */}
      <div className="flex-1">
        <span className="bg-orange-100 text-orange-300 text-lg px-5 py-2 rounded-full">
          Export Best Quality...
        </span>

        <h1 className="md:text-7xl/18 text-5xl/14 font-bold mt-4">
          Tasty Organic <span className="text-orange-500"> Fruits</span> &
          <span className="text-orange-500"> Veggies</span>
          <br /> In Your City
        </h1>

        <p className="text-zinc-600 md:text-lg max-w-[530px] mt-5 mb-10 ">
          Bred for a high content of beneficial substances. Our products are all
          fresh and healthy
        </p>
        <Button content="Shop Now" />
      </div>

      {/* {Hero Image} */}
      <div className="flex-1">
        <img src={Grocery} alt="hero image" />
      </div>
    </motion.div>
  );
};

export default Hero;
