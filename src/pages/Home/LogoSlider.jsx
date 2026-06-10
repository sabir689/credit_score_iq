import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';

import edison from '../../assets/1.edison.png';
import pg from '../../assets/pg&e.png';
import direct from '../../assets/directtv.png';
import comed from '../../assets/comed.png';
import conedison from '../../assets/conedison.jpg';

const logos = [edison, pg, direct, comed, conedison];

const LogoSlider = () => {
  return (
    // Added explicit borders, background color, and padding to match the image layout perfectly
    <section className="w-full py-8 overflow-hidden bg-white border-t border-b border-gray-100 select-none relative">
      
      {/* Premium ambient edge masks so logos beautifully fade out at the screen margins */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent" />

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={2}
          spaceBetween={40}
          loop={true}
          speed={4500} // Smooth, uninterrupted marquee timing velocity
          allowTouchMove={false} // Restricts touch dragging from interrupting the autoplay loop execution
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 3,
              spaceBetween: 50,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 60,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 70,
            },
          }}
          className="logo-swiper-wrapper flex items-center"
        >
          {/* Your fixed double array to feed Swiper enough track items on desktop screen sizes */}
          {[...logos, ...logos, ...logos].map((logo, index) => (
            <SwiperSlide key={index} className="flex items-center justify-center">
              <div className="flex items-center justify-center h-12 w-full opacity-100 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300">
                <img
                  src={logo}
                  alt={`logo-${index}`}
                  className="h-full w-auto object-contain max-w-[130px]"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default LogoSlider;