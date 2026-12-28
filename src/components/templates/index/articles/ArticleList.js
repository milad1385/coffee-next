"use client";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Article from "./Article";

function ArticleList({ articles }) {
  return (
    <main>
      <Swiper
        slidesPerView={3}
        spaceBetween={30}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          568: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        dir="rtl"
        autoplay={{ delay: 1500, disableOnInteraction: false }}
        //   rewind={true}
        loop={true}
        navigation={true}
        modules={[Navigation, Autoplay]}
        className="mySwiper articles_slider"
      >
        {articles.map((article) => (
          <SwiperSlide>
            <Article key={article._id} {...article} />
          </SwiperSlide>
        ))}
      </Swiper>
    </main>
  );
}

export default ArticleList;
