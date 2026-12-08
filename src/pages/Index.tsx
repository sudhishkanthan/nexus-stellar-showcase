
import React from 'react';
import { Hero } from '@/components/Hero';
import { HorizontalTimeline } from '@/components/HorizontalTimeline';
import { Projects } from '@/components/Projects';
import { ParticleBackground } from '@/components/ParticleBackground';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Mousewheel, Pagination, Navigation } from 'swiper/modules';

const Index = () => {
  return (
    <div className="h-screen w-screen overflow-hidden bg-gray-950 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 via-gray-950 to-black">
      <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0dGVybiBpZD0icGF0dGVybiIgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ0cmFuc3BhcmVudCIvPjxsaW5lIHgxPSIwIiB5PSIwIiB4Mj0iMCIgeTI9IjYwIiBzdHJva2U9IiMxMTExMTEiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHg9IjYwIiB5PSIwIiB4Mj0iMCIgeTI9IjAiIHN0cm9rZT0iIzExMTExMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjcGF0dGVybikiLz48L3N2Zz4=')] opacity-20"></div>
      <Swiper
        direction={'vertical'}
        slidesPerView={1}
        spaceBetween={0}
        mousewheel={true}
        pagination={{
          clickable: true,
          el: '.swiper-pagination',
          renderBullet: (_, className) => {
            return `<span class="${className} bg-white/30 hover:bg-white/50 transition-colors"></span>`;
          },
        }}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        modules={[Mousewheel, Pagination, Navigation]}
        className="h-full w-full relative z-10"
      >
        <SwiperSlide className="h-full w-full flex items-center justify-center">
          <div className="relative z-10 w-full">
            <Hero />
          </div>
        </SwiperSlide>
        <SwiperSlide className="h-full w-full flex items-center justify-center overflow-y-auto py-12">
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
            <HorizontalTimeline />
          </div>
        </SwiperSlide>
        <SwiperSlide className="h-full w-full flex items-center justify-center overflow-y-auto py-12">
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
            <Projects />
          </div>
        </SwiperSlide>
      </Swiper>
      <div className="swiper-pagination !bottom-8"></div>
      <div className="swiper-button-next after:text-white/50 hover:after:text-white transition-colors"></div>
      <div className="swiper-button-prev after:text-white/50 hover:after:text-white transition-colors"></div>
    </div>
  );
};

export default Index;
