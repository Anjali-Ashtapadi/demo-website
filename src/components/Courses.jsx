export default function Courses() {
  const courses = [
    'AI Robotics',
    'Drone Programming',
    'IoT Development',
    'Computer Vision',
    'Machine Learning',
    'Embedded Systems',
    'Autonomous Vehicles',
    'Robot Vision & Navigation',
    'Advanced AI',
    'Robotics Advanced',
    'Python for Robotics',
    'Data Science Fundamentals'
  ]

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Courses
          </h2>
          <p className="text-lg text-gray-600">
            Explore our comprehensive range of robotics and AI courses
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 bg-white"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {course}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
