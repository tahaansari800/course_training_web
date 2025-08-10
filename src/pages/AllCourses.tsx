import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Clock, Users, Star } from 'lucide-react';
import { courses } from '../data/courses';

const AllCourses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const categories = ['All', ...Array.from(new Set(courses.map(course => course.category)))];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
    
    return matchesSearch && matchesCategory && matchesLevel;
  });

  type Course = typeof courses[number];
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleCourseClick = (course: Course) => {
    setSelectedCourse(course);
    setShowModal(true);
  };

  const handleEnquiry = (course: Course) => {
    const message = `Hi! I'm interested in the "${course.title}" course. Could you please provide more information about enrollment and schedule?`;
    const whatsappUrl = `https://wa.me/918698334725?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
  <div className="bg-primary-50 py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">All Training Courses</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our comprehensive range of professional training courses designed to advance your career
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Level Filter */}
            <div>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {levels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedLevel('All');
              }}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors duration-300"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
        </div>

        {/* Course Grid */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredCourses.map((course) => (
            <div key={course.id} className="card cursor-pointer hover:shadow-2xl transition-shadow duration-300" onClick={() => handleCourseClick(course)}>
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-primary-600 font-medium bg-primary-100 px-2 py-1 rounded">{course.category}</span>
                <span className="text-sm text-primary-500 bg-primary-50 px-2 py-1 rounded">{course.level}</span>
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3">{course.title}</h3>
              <p className="text-primary-700 mb-4 line-clamp-3">{course.description}</p>
              <div className="flex items-center space-x-4 mb-4 text-sm text-primary-500">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{course.studentsEnrolled} students</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span>{course.rating}</span>
                </div>
              </div>
              <div className="flex items-center justify-end">
                <span className="btn-outline font-semibold">Tap for details</span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Popup */}
        {showModal && selectedCourse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="card max-w-lg w-full relative animate-fadeIn">
              <button className="absolute top-4 right-4 text-primary-500 hover:text-primary-900 text-2xl" onClick={() => setShowModal(false)} aria-label="Close">&times;</button>
              <img src={selectedCourse.image} alt={selectedCourse.title} className="w-full h-40 object-cover rounded-lg mb-4" />
              <h2 className="text-3xl font-bold text-primary-900 mb-2" style={{fontFamily:'Montserrat'}}> {selectedCourse.title}</h2>
              <p className="text-primary-600 mb-2">{selectedCourse.category} • {selectedCourse.level}</p>
              <p className="text-primary-700 mb-4">{selectedCourse.description}</p>
              <div className="flex items-center space-x-4 mb-4 text-sm text-primary-500">
                <Clock className="h-4 w-4" />
                <span>{selectedCourse.duration}</span>
                <Users className="h-4 w-4" />
                <span>{selectedCourse.studentsEnrolled} students</span>
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span>{selectedCourse.rating}</span>
              </div>
              <button
                className="btn-accent w-full text-lg font-semibold mt-2"
                onClick={() => handleEnquiry(selectedCourse)}
              >
                Enquire on WhatsApp
              </button>
            </div>
          </div>
        )}

        {/* No Results */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Filter className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 bg-primary-600 rounded-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-lg mb-6">Contact us for custom training solutions tailored to your needs</p>
          <Link
            to="/contact"
            className="bg-white text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AllCourses;