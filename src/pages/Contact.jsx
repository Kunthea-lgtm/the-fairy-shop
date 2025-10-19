import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section className="bg-white min-h-screen py-16 px-6 md:px-12">
      {/* Header  */}
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Contact <span className="text-pink-500">The-Fairy</span>
        </h1>
        <p className="text-gray-600 text-lg md:text-xl">
          Have questions or feedback? We’d love to hear from you!  
          Reach out to us using the form below or through our social channels.
        </p>
      </div>

      {/* Contact  */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Left: Contact  */}
        <div className="bg-pink-100 shadow-black p-8 rounded-2xl shadow-md">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Get in Touch 
          </h2>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Mail className="text-pink-500 w-6 h-6" />
              <p className="text-gray-700">support@the-fairy.com</p>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-pink-500 w-6 h-6" />
              <p className="text-gray-700">+855 123 456 789</p>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="text-pink-500 w-6 h-6" />
              <p className="text-gray-700">
                Phnom Penh, Cambodia
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-2">Business Hours</h3>
            <p className="text-gray-600"> 8:00 AM – 9:00 PM</p>
            
          </div>
        </div>

        {/*  Contact Form */}
        <form
          className="bg-pink-100 p-8 rounded-2xl shadow-md shadow-black flex flex-col gap-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <h2 className="text-2xl font-semibold text-gray-800">
            Send Us a Message 
          </h2>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Your Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Message
            </label>
            <textarea
              placeholder="Write your message..."
              rows="5"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-full flex items-center justify-center gap-2 transition"
          >
            <Send className="w-5 h-5" />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
