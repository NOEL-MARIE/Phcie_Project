"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#2E4639] text-white">
      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact</h3>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-1 text-white" />
              <span>123 Road, Dhaka, Bangladesh</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-white" />
              <span>+88017010767000</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-white" />
              <span>sajiburdemo121@gmail.com</span>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Specialties */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Specialties</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="hover:text-white cursor-pointer">Anesthesiology</li>
            <li className="hover:text-white cursor-pointer">Psychiatry</li>
            <li className="hover:text-white cursor-pointer">General surgery</li>
            <li className="hover:text-white cursor-pointer">Family medicine</li>
            <li className="hover:text-white cursor-pointer">Pediatrics</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Services</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="hover:text-white cursor-pointer">Medical</li>
            <li className="hover:text-white cursor-pointer">Operation</li>
            <li className="hover:text-white cursor-pointer">Laboratory</li>
            <li className="hover:text-white cursor-pointer">ICU</li>
            <li className="hover:text-white cursor-pointer">Patient Ward</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Social Media</h3>
          <div className="flex items-center gap-4">
            {[FaFacebookF, FaLinkedinIn, FaInstagram, FaYoutube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="border border-white rounded-full p-2 hover:bg-white hover:text-[#2E4639] transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Ligne séparatrice */}
      <div className="border-t border-gray-500/30"></div>

      {/* Bas de page */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-300">
        <p>© 2023 HEALTHY. All rights reserved.</p>
        <div className="flex items-center gap-6 mt-2 md:mt-0">
          <a href="#" className="hover:text-white">
            Terms and Conditions
          </a>
          <a href="#" className="hover:text-white">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
