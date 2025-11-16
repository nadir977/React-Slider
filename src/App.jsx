import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import { FaStar } from "react-icons/fa";
import { FaArrowRightLong, FaArrowLeftLong } from "react-icons/fa6";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import "./index.css";

const foodItems = [
  {
    img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800",
    title: "Italian Pizza",
    price: "$12",
    rating: 4.5,
  },
  {
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    title: "Cheese Burger",
    price: "$8",
    rating: 4.8,
  },
  {
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800",
    title: "Pasta Bowl",
    price: "$10",
    rating: 4.6,
  },
    {
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800",
    title: "Pasta Bowl",
    price: "$10",
    rating: 4.5,
  },
  {
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    title: "Veggie Burger",
    price: "$9",
    rating: 4.4,
  },
  {
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    title: "French Fries",
    price: "$5",
    rating: 4.2,
  },
  {
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    title: "French Fries",
    price: "$5",
    rating: 4.2,
  },
  {
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    title: "Veggie Burger",
    price: "$9",
    rating: 4.4,
  },
];

const Trending = () => {
  return (
    <section id="tranding">
      <div className="container">
        <h2 className="section-heading text-center">Trending Food</h2>
      </div>

      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        loop={true}
        slidesPerView={"auto"}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 2.5,
        }}
        pagination={{ el: ".swiper-pagination", clickable: true }}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
          clickable: true,
        }}
        modules={[EffectCoverflow, Pagination, Navigation]}
        className="tranding-slider"
      >
        {foodItems.map((item, index) => (
          <SwiperSlide key={index} className="tranding-slide">
            <div className="tranding-slide-img">
              <img src={item.img} alt={item.title} />
            </div>
            <div className="tranding-slide-content">
              <h1 className="food-price">{item.price}</h1>
              <div className="tranding-slide-content-bottom">
                <h2 className="food-name">{item.title}</h2>
                <h3 className="food-rating">
                  {item.rating}{" "}
                  <span className="rating">
                    <FaStar />
                  </span>
                </h3>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* ✅ Slider Controls with React Icons only */}
        <div className="tranding-slider-control">
          <div className="swiper-button-prev slider-arrow">
            <FaArrowLeftLong className="text-black text-xl" />
          </div>
          <div className="swiper-button-next slider-arrow">
            <FaArrowRightLong className="text-black text-xl" />
          </div>
          <div className="swiper-pagination"></div>
        </div>
      </Swiper>
    </section>
  );
};

export default Trending;
