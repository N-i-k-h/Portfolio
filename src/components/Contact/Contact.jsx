import React from "react";
import { Mail, Phone, MapPin } from "lucide-react"; // optional icons

const Contact = () => {
  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-24 px-[10vw] md:px-[7vw] lg:px-[18vw] font-sans bg-gradient-to-b from-gray-900 to-black text-white"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">CONTACT</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4 rounded-full"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          Feel free to reach out to me anytime!
        </p>
      </div>

      {/* Contact Info */}
      <div className="bg-[#0e0b1f] p-8 rounded-2xl border border-gray-700 shadow-[0_0_25px_rgba(130,69,236,0.3)] text-center space-y-6 max-w-md">
        <div className="flex flex-col items-center space-y-2">
          <Mail className="text-purple-400 w-6 h-6" />
          <p className="text-gray-300 text-lg">nikhilkashyapkn@gmail.com</p>
        </div>

        <div className="flex flex-col items-center space-y-2">
          <Phone className="text-purple-400 w-6 h-6" />
          <p className="text-gray-300 text-lg">+91 93803 71641</p>
        </div>

        <div className="flex flex-col items-center space-y-2">
          <MapPin className="text-purple-400 w-6 h-6" />
          <p className="text-gray-300 text-lg">Shimoga, Karnataka, India</p>
        </div>

        <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=nikhilkashyapkn@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-6 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition duration-300"
>
  Send Email
</a>

      </div>
    </section>
  );
};

export default Contact;
