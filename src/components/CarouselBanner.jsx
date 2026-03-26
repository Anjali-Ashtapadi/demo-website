import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'

export default function CarouselBanner() {
  const [activeSlide, setActiveSlide] = useState(0)

  const items = [
    {
      id: 1,
      title: 'AI-Powered Robotics',
      subtitle: 'Master autonomous systems',
      gradient: 'from-slate-900 via-blue-900 to-cyan-700',
      accent: 'from-blue-500 to-cyan-300',
      icon: '🤖',
      pattern: 'radial-gradient(at 20% 50%, rgba(59, 130, 246, 0.3) 0px, transparent 50%), radial-gradient(at 80% 80%, rgba(34, 211, 238, 0.3) 0px, transparent 50%)'
    },
    {
      id: 2,
      title: 'Drone Programming',
      subtitle: 'Build next-gen flying tech',
      gradient: 'from-slate-900 via-purple-900 to-blue-800',
      accent: 'from-purple-500 to-blue-400',
      icon: '🚁',
      pattern: 'radial-gradient(at 30% 40%, rgba(147, 51, 234, 0.3) 0px, transparent 50%), radial-gradient(at 70% 70%, rgba(59, 130, 246, 0.3) 0px, transparent 50%)'
    },
    {
      id: 3,
      title: 'IoT & Embedded Systems',
      subtitle: 'Connect the world seamlessly',
      gradient: 'from-slate-900 via-pink-900 to-purple-800',
      accent: 'from-pink-500 to-purple-400',
      icon: '⚡',
      pattern: 'radial-gradient(at 25% 60%, rgba(236, 72, 153, 0.3) 0px, transparent 50%), radial-gradient(at 75% 40%, rgba(147, 51, 234, 0.3) 0px, transparent 50%)'
    },
    {
      id: 4,
      title: 'Computer Vision',
      subtitle: 'See like machines do',
      gradient: 'from-slate-900 via-orange-900 to-pink-800',
      accent: 'from-orange-500 to-pink-400',
      icon: '👁️',
      pattern: 'radial-gradient(at 35% 45%, rgba(249, 115, 22, 0.3) 0px, transparent 50%), radial-gradient(at 65% 75%, rgba(236, 72, 153, 0.3) 0px, transparent 50%)'
    },
    {
      id: 5,
      title: 'Machine Learning Basics',
      subtitle: 'Understand AI fundamentals',
      gradient: 'from-slate-900 via-green-900 to-blue-800',
      accent: 'from-green-500 to-blue-400',
      icon: '🧠',
      pattern: 'radial-gradient(at 40% 50%, rgba(34, 197, 94, 0.3) 0px, transparent 50%), radial-gradient(at 70% 60%, rgba(59, 130, 246, 0.3) 0px, transparent 50%)'
    }
  ]

  return (
    <div className="relative w-full h-64 sm:h-80 lg:h-96">
      <style>{`
        .swiper-container {
          width: 100%;
          height: 100%;
        }

        .swiper-slide {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          padding: 0 16px;
        }

        .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.4);
          opacity: 0.6;
          border: 1px solid rgba(255, 255, 255, 0.3);
          transition: all 0.3s ease;
        }

        .swiper-pagination-bullet-active {
          background: linear-gradient(to right, #3b82f6, #8b5cf6);
          opacity: 1;
          width: 32px;
          border-radius: 10px;
          border-color: rgba(255, 255, 255, 0.5);
        }

        .swiper-pagination {
          bottom: 30px;
          z-index: 30;
        }

        .swiper {
          width: 100%;
          height: 100%;
          border-radius: 28px;
          overflow: hidden;
        }

        /* Fade effect styling */
        .swiper-fade .swiper-slide {
          pointer-events: none;
        }

        .swiper-fade .swiper-slide.swiper-slide-active {
          pointer-events: auto;
        }
      `}</style>

      <Swiper
        modules={[Pagination, Autoplay]}
        effect="fade"
        grabCursor={false}
        centeredSlides={false}
        slidesPerView={1}
        speed={1200}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          el: '.swiper-pagination',
          type: 'bullets',
          clickable: true,
        }}
        onSlideChange={(swiper) => setActiveSlide(swiper.activeIndex)}
        className="w-full h-full"
      >
        {items.map((item) => (
          <SwiperSlide key={item.id} className="w-full h-full flex items-center justify-center">
            <div
              className={`bg-gradient-to-br ${item.gradient} w-full h-full flex flex-col justify-between p-8 sm:p-12 lg:p-16 rounded-3xl shadow-lg relative overflow-hidden group`}
            >
              {/* Pattern background */}
              <div className="absolute inset-0" style={{ backgroundImage: item.pattern }}></div>

              {/* Animated gradient orbs */}
              <div
                className="absolute top-0 -right-32 w-64 h-64 rounded-full blur-[80px] opacity-30 group-hover:opacity-40 transition-opacity duration-300"
                style={{ background: `linear-gradient(135deg, rgba(59, 130, 246, 0.5), rgba(34, 211, 238, 0.5))` }}
              ></div>
              <div
                className="absolute -bottom-32 -left-32 w-72 h-72 rounded-full blur-[80px] opacity-25 group-hover:opacity-35 transition-opacity duration-300"
                style={{ background: `linear-gradient(135deg, rgba(147, 51, 234, 0.5), rgba(236, 72, 153, 0.5))` }}
              ></div>

              {/* Content */}
              <div className="relative z-10 space-y-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-5xl group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <div className="space-y-3">
                  <h3 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-lg sm:text-xl lg:text-2xl text-white/80 font-light">{item.subtitle}</p>
                </div>
              </div>

              {/* Bottom accent with stats */}
              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
                <div className="hidden lg:block">
                  <div className="flex gap-4">
                    <div className="space-y-1">
                      <p className="text-3xl font-bold text-white">500+</p>
                      <p className="text-white/70 text-sm font-medium">Students Enrolled</p>
                    </div>
                    <div className="w-px bg-white/20"></div>
                    <div className="space-y-1">
                      <p className="text-3xl font-bold text-white">4.8★</p>
                      <p className="text-white/70 text-sm font-medium">Average Rating</p>
                    </div>
                  </div>
                </div>
                <button className={`px-8 py-3 bg-gradient-to-r ${item.accent} text-slate-900 font-bold rounded-full shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-sm border border-white/20`}>
                  Explore Course →
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Pagination Dots */}
        <div className="swiper-pagination relative mt-8"></div>
      </Swiper>

      {/* Slide Counter */}
      <div className="absolute bottom-10 right-8 z-30 text-white text-sm font-medium bg-white/10 backdrop-blur px-4 py-2 rounded-full">
        {activeSlide + 1} / {items.length}
      </div>
    </div>
  )
}
