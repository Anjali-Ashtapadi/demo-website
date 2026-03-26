import CarouselBanner from './CarouselBanner'

export default function Hero() {
  return (
    <>
      {/* Hero Content Section */}
      <section id="home" className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2s"></div>
        <div className="absolute -bottom-8 left-20 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4s"></div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 sm:pt-32 sm:pb-40">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="flex justify-center">
              <span className="px-4 py-2 rounded-full bg-white/40 backdrop-blur-sm border border-white/20 text-sm font-semibold text-gray-700 hover:bg-white/60 transition-all duration-300">
                🚀 Welcome to the future of learning
              </span>
            </div>

            {/* Main heading */}
            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="block text-gray-900">Elevate Your</span>
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Learning Journey
                </span>
              </h1>
              
              <p className="mx-auto max-w-2xl text-xl sm:text-2xl text-gray-700 leading-relaxed">
                Master in-demand skills with expert-led courses, real-world projects, and a supportive community.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-full shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105 active:scale-95 transition-all duration-300">
                Start Learning Free
              </button>
              <button className="px-8 py-4 bg-white/40 backdrop-blur-sm hover:bg-white/60 text-gray-900 text-lg font-semibold rounded-full border border-white/20 hover:border-white/40 transition-all duration-300">
                Explore Courses
              </button>
            </div>

            {/* Stats */}
            <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="space-y-2">
                <p className="text-4xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">10K+</p>
                <p className="text-gray-700 font-medium">Active Learners</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">500+</p>
                <p className="text-gray-700 font-medium">Courses</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">95%</p>
                <p className="text-gray-700 font-medium">Success Rate</p>
              </div>
            </div>
          </div>

          {/* Carousel Banner - before video */}
          <div className="mt-20 w-full">
            <CarouselBanner />
          </div>
        </div>

        <style>{`
          @keyframes blob {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
          }
          .animate-blob {
            animation: blob 7s infinite;
          }
          .animation-delay-2s {
            animation-delay: 2s;
          }
          .animation-delay-4s {
            animation-delay: 4s;
          }
        `}</style>
      </section>
    </>
  )
}
