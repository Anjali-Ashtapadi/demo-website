import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const contactInfo = [
    {
      icon: '📧',
      label: 'Email',
      value: 'support@tyche.com',
      link: 'mailto:support@tyche.com'
    },
    {
      icon: '📱',
      label: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: '📍',
      label: 'Address',
      value: '123 Tech Street, Silicon Valley, CA 94025',
      link: 'https://maps.google.com'
    }
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send this to a backend service
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="relative py-20 sm:py-32 lg:py-40 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-48 -mt-48"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-48 -mb-48"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="block text-gray-900">Get In Touch</span>
            <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              We'd Love to Hear From You
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-gray-700 leading-relaxed">
            Have a question or feedback? Reach out to us using the form below or contact us directly. 
            We're here to help and will respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form - Left Side */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-4 p-6 rounded-2xl bg-white border border-slate-200 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-semibold text-gray-900">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                  placeholder="Your name"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                  placeholder="your@email.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-900">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                  placeholder="Subject"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-semibold text-gray-900">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none text-sm"
                  placeholder="Your message..."
                ></textarea>
              </div>

              {submitted && (
                <div className="p-3 rounded-lg bg-green-50 border border-green-200">
                  <p className="text-green-800 font-semibold text-sm">
                    ✓ Thank you! Your message has been sent successfully.
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="w-full px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/50 hover:scale-105 active:scale-95 transition-all duration-300 text-sm"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right Side - Contact Info and Map */}
          <div className="space-y-6">
            {/* Contact Information - Simple */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">Contact Info</h3>
              <div className="space-y-3 text-gray-700">
                <p><strong>Email:</strong> <a href="mailto:support@tyche.com" className="text-blue-600 hover:underline">support@tyche.com</a></p>
                <p><strong>Phone:</strong> <a href="tel:+15551234567" className="text-blue-600 hover:underline">+1 (555) 123-4567</a></p>
                <p><strong>Address:</strong> 123 Tech Street, Silicon Valley, CA 94025</p>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3169.2159849827157!2d-122.07572402345008!3d37.38495057181849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fba02425a401d%3A0x6c296c66cb1da4a7!2s123%20Tech%20Street%2C%20Silicon%20Valley%2C%20CA%2094025!5e0!3m2!1sen!2sus!4v1600000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Tyche Location Map"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
