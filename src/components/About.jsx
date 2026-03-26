export default function About() {
  const stats = [
    { number: '10K+', label: 'Active Learners', color: 'from-blue-600 to-blue-400' },
    { number: '500+', label: 'Expert Courses', color: 'from-purple-600 to-purple-400' },
    { number: '95%', label: 'Success Rate', color: 'from-pink-600 to-pink-400' },
    { number: '4.8★', label: 'Average Rating', color: 'from-green-600 to-green-400' }
  ]

  const features = [
    {
      icon: '🎓',
      title: 'Expert-Led Courses',
      description: 'Learn from industry professionals with years of experience in robotics, AI, and cutting-edge technologies.'
    },
    {
      icon: '🚀',
      title: 'Real-World Projects',
      description: 'Work on practical projects that mirror real-world challenges and build a strong portfolio.'
    },
    {
      icon: '👥',
      title: 'Community Support',
      description: 'Connect with thousands of learners, share knowledge, and grow together in our vibrant community.'
    },
    {
      icon: '📈',
      title: 'Career Advancement',
      description: 'Get job-ready with skills that employers demand in robotics, AI, and automation fields.'
    },
    {
      icon: '⚡',
      title: 'Flexible Learning',
      description: 'Learn at your own pace with lifetime access to course materials and regular updates.'
    },
    {
      icon: '🏆',
      title: 'Certifications',
      description: 'Earn recognized certifications that validate your expertise and boost your professional profile.'
    }
  ]

  const values = [
    { title: 'Innovation', description: 'Constantly evolving curriculum with latest technologies' },
    { title: 'Excellence', description: 'High-quality content and experienced instructors' },
    { title: 'Accessibility', description: 'Making advanced tech education available to everyone' }
  ]

  return (
    <section id="about" className="relative py-20 sm:py-32 lg:py-40 bg-white overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-48 -mb-48"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-6 mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="block text-gray-900">About Tyche</span>
            <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Transforming Tech Education
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg sm:text-xl text-gray-700 leading-relaxed">
            At Tyche, we believe that quality tech education should be accessible to everyone. 
            We're on a mission to empower learners with the skills to excel in robotics, AI, and modern technologies.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-2">
              <p className={`text-3xl sm:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.number}
              </p>
              <p className="text-gray-600 font-medium text-sm sm:text-base">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="mb-20">
          <h3 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose Tyche?
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 hover:from-blue-50 hover:to-purple-50 border border-slate-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Vision & Values */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Vision */}
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Our Vision</h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              To be the world's leading platform for practical tech education, empowering millions to 
              master robotics, artificial intelligence, and emerging technologies that shape the future.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              We envision a world where anyone, regardless of background or location, can access world-class 
              education and build a thriving career in technology.
            </p>
          </div>

          {/* Core Values */}
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Core Values</h3>
            <div className="space-y-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="p-5 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200"
                >
                  <h4 className="font-bold text-gray-900 mb-1">{value.title}</h4>
                  <p className="text-gray-700 text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"></div>
          <div className="relative px-8 sm:px-12 lg:px-16 py-12 sm:py-16 text-center space-y-6">
            <h3 className="text-3xl sm:text-4xl font-bold text-white">
              Ready to Start Your Journey?
            </h3>
            <p className="mx-auto max-w-2xl text-lg text-white/90">
              Join thousands of learners already transforming their careers with Tyche.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-full hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300">
                Explore Courses
              </button>
              <button className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white font-bold rounded-full border border-white/30 hover:bg-white/30 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
