import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, QrCode, Zap, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-28 pb-16 px-4 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <h1 className="text-4xl font-bold text-gray-900">About QRMaker</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          QRMaker is a modern web application designed to help businesses and individuals create high-quality, 
          customizable QR codes in seconds. Our mission is to make QR code generation simple, secure, and beautiful.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
            <div className="bg-indigo-50 w-10 h-10 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
              <CheckCircle2 size={20} />
            </div>
            <h3 className="font-bold text-lg mb-2">Our Values</h3>
            <p className="text-gray-600">We believe in privacy, simplicity, and great design. Every tool we build reflects these principles.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
            <div className="bg-green-50 w-10 h-10 rounded-lg flex items-center justify-center text-green-600 mb-4">
              <QrCode size={20} />
            </div>
            <h3 className="font-bold text-lg mb-2">Technology</h3>
            <p className="text-gray-600">Built using React, Tailwind CSS, and Vite for the fastest possible user experience.</p>
          </div>
        </div>

        <section className="space-y-4 pt-8">
          <h2 className="text-2xl font-bold text-gray-900">Why choose us?</h2>
          <ul className="space-y-3">
            {[
              "Completely free to use for personal projects",
              "No tracking or data collection of your QR content",
              "High-resolution PNG downloads",
              "Customizable colors and logos",
              "Instant generation without page reloads"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-600"></div>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </motion.div>
    </div>
  );
};

export default About;
