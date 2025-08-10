import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
  <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <GraduationCap className="h-8 w-8 text-primary-100" />
              <span className="text-xl font-bold text-white">XYZ Training</span>
            </div>
            <p className="text-primary-100 mb-4">
              Leading provider of professional training courses with industry-recognized certifications. 
              Empowering professionals with skills for career advancement.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-primary-100 hover:text-white cursor-pointer" />
              <Twitter className="h-5 w-5 text-primary-100 hover:text-white cursor-pointer" />
              <Linkedin className="h-5 w-5 text-primary-100 hover:text-white cursor-pointer" />
              <Instagram className="h-5 w-5 text-primary-100 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-primary-100 hover:text-white">Home</Link></li>
              <li><Link to="/courses" className="text-primary-100 hover:text-white">All Courses</Link></li>
              <li><Link to="/student-says" className="text-primary-100 hover:text-white">Student Says</Link></li>
              <li><Link to="/blogs" className="text-primary-100 hover:text-white">Blogs</Link></li>
              <li><Link to="/contact" className="text-primary-100 hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Popular Courses</h3>
            <ul className="space-y-2 text-primary-100">
              <li>Safety Management</li>
              <li>Quality Assurance</li>
              <li>Environmental Management</li>
              <li>Risk Assessment</li>
              <li>Compliance Training</li>
              <li>Leadership Development</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-100" />
                <span className="text-primary-100">+91 86983 34725</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-100" />
                <span className="text-primary-100">info@xyztraining.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary-100 mt-1" />
                <span className="text-primary-100">
                  123 Training Center, Business District<br />
                  Mumbai, Maharashtra 400001
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-8 pt-8 text-center">
          <p className="text-primary-100">
            © 2025 XYZ Training. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;