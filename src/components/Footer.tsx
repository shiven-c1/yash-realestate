import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Clock } from "lucide-react";
import logoImage from "@/assets/log.png";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img src={logoImage} alt="Padam Property Planner Logo" className="w-12 h-12 rounded-md object-cover" />
              <span className="font-bold text-xl">
                <span className="text-white">Padam</span> <span className="text-accent">Property Planner</span>
              </span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Get Suggestions from our Property Advisore if you want More details
            </p>
            <div className="flex space-x-4">
              
              <a href="https://www.instagram.com/padampropertyplanner?igsh=MXB4NGtnNnNqcjkyZw==" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
             
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#properties" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Properties
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-white transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Contact
                </a>
              </li>
              <li>
                <Link to="/properties" className="text-gray-300 hover:text-white transition-colors text-sm">
                  All Properties
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Investment Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Property Types */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Property Types</h3>
            <ul className="space-y-2">
              <li>
                <a href="#apartments" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Apartments
                </a>
              </li>
              <li>
                <a href="#villa" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Villas
                </a>
              </li>
              <li>
                <a href="#farmhouse" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Farmhouses
                </a>
              </li>
              <li>
                <a href="#layouts" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Layouts
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Commercial
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-accent" />
                <span className="text-gray-300 text-sm">
                  Agra, Uttar Pradesh, India
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-accent" />
                <a href="tel:7055757771" className="text-gray-300 hover:text-white transition-colors text-sm">
                  +91 7055757771
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-accent" />
                <a href="tel:9917257043" className="text-gray-300 hover:text-white transition-colors text-sm">
                  +91 9917257043
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-accent" />
                <a href="mailto:p.prakash0108@gmail.com" className="text-gray-300 hover:text-white transition-colors text-sm">
                  p.prakash0108@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-accent" />
                <span className="text-gray-300 text-sm">
                  Mon - Sat: 9:00 AM - 7:00 PM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 Padam Property Planner. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
