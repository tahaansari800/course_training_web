import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';

const StudentSays = () => {
  const categories = ['All', ...Array.from(new Set(testimonials.map(t => t.course)))];

  return (
  <div className="bg-primary-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-primary-900 mb-4">What Our Students Say</h1>
          <p className="text-lg text-primary-600 max-w-3xl mx-auto">
            Real feedback from professionals who have transformed their careers with our training programs
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-700 mb-2">500+</div>
            <div className="text-primary-500">Happy Students</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-700 mb-2">4.8</div>
            <div className="text-primary-500">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-700 mb-2">95%</div>
            <div className="text-primary-500">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-700 mb-2">25+</div>
            <div className="text-primary-500">Course Programs</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-xl shadow-card p-6 hover:shadow-2xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <Quote className="h-8 w-8 text-primary-600 mr-3" />
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-primary-900 mb-6 italic">"{testimonial.content}"</p>
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-primary-900">{testimonial.name}</p>
                  <p className="text-sm text-primary-500">{testimonial.role}</p>
                  <p className="text-sm text-primary-700">{testimonial.company}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-primary-100">
                <p className="text-sm text-primary-500">Course: {testimonial.course}</p>
                <p className="text-xs text-primary-400">Completed: {new Date(testimonial.date).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Success Stories */}
        <div className="bg-accent-100 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-accent-900 mb-8 text-center">Success Stories</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-black rounded-lg p-6 border border-accent-900">
              <div className="flex items-center mb-4">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150"
                  alt="Success Story"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="text-xl font-semibold text-white">Career Transformation</h3>
                  <p className="text-accent-500">From Engineer to Safety Manager</p>
                </div>
              </div>
              <p className="text-accent-500">
                "After completing the Safety Management System course, I was promoted from a junior engineer 
                to Safety Manager within 6 months. The practical knowledge and certification gave me the 
                confidence to take on leadership responsibilities."
              </p>
              <div className="mt-4 text-sm text-accent-400">
                <p><strong>Rajesh Kumar</strong> - Safety Manager at Tata Steel</p>
                <p>Salary increase: 150%</p>
              </div>
            </div>

            <div className="bg-black rounded-lg p-6 border border-accent-900">
              <div className="flex items-center mb-4">
                <img
                  src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150"
                  alt="Success Story"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="text-xl font-semibold text-white">Industry Switch</h3>
                  <p className="text-accent-500">From IT to Environmental Consulting</p>
                </div>
              </div>
              <p className="text-accent-500">
                "The ISO 14001 Environmental Management course helped me transition from IT to environmental 
                consulting. The comprehensive curriculum and expert guidance made the career switch smooth 
                and successful."
              </p>
              <div className="mt-4 text-sm text-accent-400">
                <p><strong>Priya Sharma</strong> - Environmental Consultant</p>
                <p>Successfully switched industries</p>
              </div>
            </div>
          </div>
        </div>

        {/* Video Testimonials */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-accent-900 mb-8 text-center">Video Testimonials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((index) => (
              <div key={index} className="bg-accent-200 rounded-lg aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-accent-500">Video Testimonial {index}</p>
                  <p className="text-sm text-accent-400">Click to play</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Company Logos */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-accent-900 mb-8">Our Students Work At</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              'Tata Steel', 'Reliance Industries', 'L&T Construction', 
              'BHEL', 'Mahindra & Mahindra', 'HDFC Bank'
            ].map((company, index) => (
              <div key={index} className="text-center">
                <div className="bg-accent-100 rounded-lg p-6 hover:bg-accent-200 transition-colors duration-300">
                  <p className="font-semibold text-accent-900">{company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-accent-900 rounded-lg p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join Our Success Stories?</h2>
          <p className="text-xl mb-8">Start your journey towards career advancement today</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/courses"
              className="bg-white text-accent-900 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-accent-100 transition-colors duration-300"
            >
              Browse Courses
            </a>
            <a
              href="/enquiry"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-accent-900 transition-colors duration-300"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentSays;