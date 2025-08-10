import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Award, Star, CheckCircle } from 'lucide-react';
import { getFeaturedCourses } from '../data/courses';
import { getFeaturedTestimonials } from '../data/testimonials';
import { getFeaturedBlogs } from '../data/blogs';

const Home = () => {
  const featuredCourses = getFeaturedCourses();
  const testimonials = getFeaturedTestimonials();
  const blogs = getFeaturedBlogs();

  const stats = [
    { number: '500+', label: 'Students Trained' },
    { number: '50+', label: 'Expert Instructors' },
    { number: '25+', label: 'Course Programs' },
    { number: '95%', label: 'Success Rate' }
  ];

  const features = [
    {
      icon: BookOpen,
      title: 'Expert-Led Training',
      description: 'Learn from industry professionals with years of practical experience'
    },
    {
      icon: Award,
      title: 'Industry Certifications',
      description: 'Earn recognized certifications that boost your career prospects'
    },
    {
      icon: Users,
      title: 'Flexible Learning',
      description: 'Choose from online, offline, or hybrid learning modes'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-900 to-primary-700 text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)'
          }}
        >
          <div className="absolute inset-0 bg-primary-900 bg-opacity-80"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Professional <span className="text-primary-300">Training Courses</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                Advance Your Career with Industry-Recognized Certifications
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/courses"
                  className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Browse Courses</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/enquiry"
                  className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary-900 transition-colors duration-300"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose GreenW Training?</h2>
            <p className="text-lg text-gray-600">We provide comprehensive training solutions for professional development</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-300">
                <feature.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary-900 mb-4">Featured Courses</h2>
            <p className="text-lg text-primary-600">Explore our most popular training programs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featuredCourses.map((course) => (
              <div key={course.id} className="card cursor-pointer hover:shadow-2xl transition-shadow duration-300">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-primary-600 font-medium bg-primary-100 px-2 py-1 rounded">{course.category}</span>
                  <span className="text-sm text-primary-500 bg-primary-50 px-2 py-1 rounded">{course.duration}</span>
                </div>
                <h3 className="text-xl font-bold text-primary-900 mb-3">{course.title}</h3>
                <p className="text-primary-700 mb-4 line-clamp-3">{course.description}</p>
                <div className="flex items-center justify-end">
                  <Link
                    to={`/course/${course.slug}`}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link
              to="/courses"
              className="btn-primary inline-flex items-center space-x-2 text-lg"
            >
              <span>View All Courses</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Students Say</h2>
            <p className="text-lg text-gray-600">Real feedback from our successful graduates</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">"{testimonial.content}"</p>
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/student-says"
              className="bg-transparent border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-600 hover:text-white transition-colors duration-300"
            >
              Read More Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest from Our Blog</h2>
            <p className="text-lg text-gray-600">Stay updated with industry insights and training tips</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div key={blog.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-primary-600 font-medium">{blog.category}</span>
                    <span className="text-sm text-gray-500">{blog.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{blog.title}</h3>
                  <p className="text-gray-600 mb-4">{blog.excerpt}</p>
                  <Link
                    to={`/blog/${blog.slug}`}
                    className="text-primary-600 font-medium hover:text-primary-700 inline-flex items-center space-x-1"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/blogs"
              className="bg-transparent border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-600 hover:text-white transition-colors duration-300"
            >
              View All Articles
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-primary-900"></div>
        <div 
          className="absolute inset-0 bg-grid-white/[0.2] bg-center [mask-image:linear-gradient(0deg,transparent,rgba(255,255,255,0.6),transparent)]"
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Advance Your Career?
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-primary-100">
              Join thousands of professionals who have transformed their careers with our training programs
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-2xl mx-auto">
              <Link
                to="/enquiry"
                className="bg-white text-primary-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Start Your Journey
              </Link>
              <Link
                to="/contact"
                className="bg-primary-700 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border border-primary-400/30"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;