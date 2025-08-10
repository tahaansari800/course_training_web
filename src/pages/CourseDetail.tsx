import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Users, Award, Star, CheckCircle, MessageCircle, ArrowLeft } from 'lucide-react';
import { getCourseBySlug } from '../data/courses';

const CourseDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const course = getCourseBySlug(slug || '');

  if (!course) {
    return (
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <p className="text-lg text-gray-600 mb-8">The course you're looking for doesn't exist.</p>
          <Link
            to="/courses"
            className="bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors duration-300"
          >
            Browse All Courses
          </Link>
        </div>
      </div>
    );
  }

  const handleWhatsAppEnquiry = async () => {
    try {
      // Get device information
      const deviceInfo = {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        vendor: navigator.vendor,
        language: navigator.language,
        screenSize: `${window.screen.width}x${window.screen.height}`,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
      };

      // Get location information
      let locationInfo = 'Location permission denied';
      try {
        const position: GeolocationPosition = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
            (pos: GeolocationPosition) => resolve(pos),
            (err: GeolocationPositionError) => reject(err)
          );
        });
        locationInfo = `Location: ${position.coords.latitude}, ${position.coords.longitude}`;
      } catch (error) {
        console.log('Location access denied or unavailable');
      }

      // Format the message with all information
      const message = `Hi! I'm interested in the "${course.title}" course.\n\n` +
        `*Device Information:*\n` +
        `- Browser: ${deviceInfo.userAgent.split(')')[0]})\n` +
        `- Platform: ${deviceInfo.platform}\n` +
        `- Language: ${deviceInfo.language}\n` +
        `- Screen Size: ${deviceInfo.screenSize}\n` +
        `- Time Zone: ${deviceInfo.timeZone}\n\n` +
        `*Location Info:*\n${locationInfo}\n\n` +
        `Could you please provide more information about enrollment and schedule?`;

      const whatsappUrl = `https://wa.me/918698334725?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    } catch (error) {
      console.error('Error gathering information:', error);
      // Fallback message if there's an error
      const fallbackMessage = `Hi! I'm interested in the "${course.title}" course. Could you please provide more information about enrollment and schedule?`;
      const whatsappUrl = `https://wa.me/918698334725?text=${encodeURIComponent(fallbackMessage)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-primary-600">Home</Link>
            <span className="text-gray-400">/</span>
            <Link to="/courses" className="text-gray-500 hover:text-primary-600">Courses</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{course.title}</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Link
                  to="/courses"
                  className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Courses</span>
                </Link>
              </div>
              
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-sm text-primary-600 font-medium bg-primary-50 px-3 py-1 rounded-full">
                  {course.category}
                </span>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  {course.level}
                </span>
              </div>
              
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{course.title}</h1>
              <p className="text-lg text-gray-600 mb-6">{course.description}</p>
              
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-600">{course.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-600">{course.studentsEnrolled} students</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="text-gray-600">{course.rating} rating</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-primary-600">{course.price}</span>
                <button
                  onClick={handleWhatsAppEnquiry}
                  className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors duration-300 flex items-center space-x-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Enquire on WhatsApp</span>
                </button>
              </div>
            </div>
            
            <div>
              <img
                src={course.image}
                alt={course.title}
                className="w-full rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">What You'll Get</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {course.features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-primary-600 mt-1" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Curriculum */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Course Curriculum</h2>
          <div className="space-y-6">
            {course.curriculum.map((module, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Module {index + 1}: {module.module}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {module.topics.map((topic, topicIndex) => (
                    <div key={topicIndex} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-primary-600" />
                      <span className="text-gray-700">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prerequisites & Certification */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Prerequisites */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Prerequisites</h2>
              <div className="space-y-3">
                {course.prerequisites.map((prerequisite, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary-600 mt-1" />
                    <span className="text-gray-700">{prerequisite}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certification */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Certification</h2>
              <div className="bg-primary-50 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Award className="h-8 w-8 text-primary-600" />
                  <h3 className="text-xl font-semibold text-gray-900">{course.certification}</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Upon successful completion of this course, you will receive an industry-recognized certification
                  that validates your expertise and enhances your career prospects.
                </p>
                <div className="text-sm text-gray-600">
                  <p><strong>Instructor:</strong> {course.instructor}</p>
                  <p><strong>Certificate Validity:</strong> Lifetime</p>
                  <p><strong>Recognition:</strong> Industry-wide acceptance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8">Join {course.studentsEnrolled}+ students who have already enrolled in this course</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleWhatsAppEnquiry}
              className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Enquire Now</span>
            </button>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetail;