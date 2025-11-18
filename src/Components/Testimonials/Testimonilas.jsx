import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Heading from "../Heading/Heading";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Customer1 from "../../assets/customer1.jpg";
import Customer2 from "../../assets/customer2.jpg";
import Customer3 from "../../assets/customer3.jpg";
import Customer4 from "../../assets/customer4.jpg";
import Customer5 from "../../assets/customer5.jpg";
import { FaStar } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";

const Testimonilas = () => {
  return (
    <section>
      <div className="max-w-[1200px] px-10 mx-auto py-10">
        <Heading highlight="Customers" heading="Saying" />

        {/* {right left arrow} */}
        <div className=" flex justify-end py-5 gap-x-3">
          <button className="custom-prev text-2xl text-zinc-800 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer rounded-lg h-11 w-11 flex justify-center items-center bg-zinc-100 gap-3">
            <IoIosArrowBack />
          </button>
          <button className=" custom-next text-2xl text-zinc-800 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer rounded-lg h-11 w-11 flex justify-center items-center bg-zinc-100 gap-3">
            <IoIosArrowForward />
          </button>
        </div>

        <Swiper
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          {review.map((item) => {
            return (
              <SwiperSlide className="bg-zinc-100 rounded-xl p-8 ">
                <div className="flex gap-5 items-center">
                  <div className="w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 overflow-hidden">
                    <img src={item.image} className="w-full h-full" />
                  </div>

                  <div>
                    <h5 className="text-xl font-bold">{item.name}</h5>
                    <p className="text-zinc-600">{item.profession}</p>
                    <span className="flex text-yellow-400 mt-3 text-xl gap-1">
                      {Array.from({ length: item.rating }, (_, index) => (
                        <FaStar />
                      ))}
                    </span>
                  </div>
                </div>

                <div className="mt-10">
                  <p className="text-zinc-600">{item.para}</p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonilas;

const review = [
  {
    id: 1,
    name: "Emily Johnson",
    profession: "Food Blogger",
    rating: 4,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, voluptatibus .",
    image: Customer1,
  },

  {
    id: 2,
    name: "David Smith",
    profession: "Chef",
    rating: 3,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, voluptatibus",
    image: Customer2,
  },

  {
    id: 3,
    name: "Alay Zhara",
    profession: "Model",
    rating: 4,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, voluptatibus",
    image: Customer3,
  },

  {
    id: 4,
    name: "Carlos Mendas",
    profession: "Fitness Coach",
    rating: 5,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, voluptatibus",
    image: Customer4,
  },

  {
    id: 5,
    name: "Ben Stoke",
    profession: "Nutritionalis",
    rating: 3,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, voluptatibus",
    image: Customer5,
  },
];
