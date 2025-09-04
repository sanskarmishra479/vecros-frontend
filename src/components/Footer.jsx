import React from 'react';
import { FaLinkedin, FaFacebook, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-5">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex justify-center">
          <img src="https://www.vecros.com/static/media/logo.ffda51cadb3fb4901613.png" alt="Logo" className="h-10 filter invert brightness-0" />
        </div>

        <p className="text-center text-sm">
          We are pushing state of the art technology to combine machine intelligence with robust & reliable systems for
          solving every day problems in ways no one has ever imagined.
        </p>

        <div className="flex justify-center space-x-4">
          <a href="#" className="hover:text-blue-500"><FaLinkedin size={20} /></a>
          <a href="#" className="hover:text-blue-500"><FaFacebook size={20} /></a>
          <a href="#" className="hover:text-blue-500"><FaTwitter size={20} /></a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-sm">
          <div>
            <h3 className="font-semibold mb-2">Products</h3>
            <p>ATHERA</p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Solutions</h3>
            <ul className="space-y-1">
              <li>Mapping</li>
              <li>Oil and Gas</li>
              <li>Construction</li>
              <li>Agriculture</li>
              <li>Public Safety</li>
              <li>Transportation</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Resources</h3>
            <ul className="space-y-1">
              <li>News</li>
              <li>Enterprise Customer</li>
              <li>Events</li>
              <li>Gallery</li>
              <li>Legal</li>
              <li>Policies</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Support</h3>
            <ul className="space-y-1">
              <li>FAQS</li>
              <li>Contact Support</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">About Us</h3>
            <ul className="space-y-1">
              <li>Team</li>
              <li>Career</li>
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 pt-6 text-sm border-t border-gray-700">
          <div>
            <h3 className="font-semibold mb-2">Contact Us</h3>
            <p>Email: contact@vecros.com</p>
            <p>New Delhi-110016</p>
            <p>Monday to Saturday</p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Subscribe</h3>
            <p className="mb-2">Be the first to hear about our new launch.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your Email Address"
                className="flex-grow px-3 py-2 rounded-l bg-gray-800 focus:outline-none"
              />
              <button className="bg-blue-600 px-4 py-2 rounded-r hover:bg-blue-700">
                SUBMIT
              </button>
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-gray-500 pt-5 border-t border-gray-700">
          Copyright © VECROS TECHNOLOGIES PVT LTD 2025.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
