import React from "react";
import { Heart, Sparkles, ShoppingBag } from "lucide-react";

const About = () => {
  return (
    <section className="bg-white min-h-screen py-16 px-6 md:px-12">
      
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          About <span className="text-pink-500">The-Fairy</span>
        </h1>
        <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
          The-Fairy is your destination for modern, elegant, and timeless women’s fashion.  
          We believe every woman deserves to feel confident, beautiful, and unique — every day.
        </p>
      </div>

      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <img
          src="https://i.pinimg.com/736x/be/43/a8/be43a83e02bb82066d8b598a4cc90f97.jpg"
          alt="The-Fairy Fashion"
          className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
        />

        <div>
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">
            Our Story 
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Founded in 2024, The-Fairy began as a small boutique passionate about celebrating
            femininity through fashion. Our mission is to inspire women to express themselves 
            through carefully curated collections that blend comfort, elegance, and creativity.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Every piece is selected with love and attention to detail, ensuring high-quality materials 
            and a perfect fit for every woman. Whether you’re dressing for work, a date, or a special 
            occasion, The-Fairy helps you shine like the star you are .
          </p>
        </div>
      </div>

      
      <div className="max-w-6xl mx-auto mt-20 text-center">
        <h2 className="text-3xl font-semibold text-gray-800 mb-10">
          Our Core Values
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="bg-white rounded-2xl shadow-black shadow-md p-8 hover:shadow-lg transition">
            <Sparkles className="w-10 h-10 text-pink-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Quality & Style</h3>
            <p className="text-gray-600">
              We bring you beautifully crafted designs that never compromise on quality or comfort.
            </p>
          </div>

          
          <div className="bg-white rounded-2xl shadow-md shadow-black p-8 hover:shadow-lg transition">
            <Heart className="w-10 h-10 text-pink-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Empowerment</h3>
            <p className="text-gray-600">
              We believe fashion is a way to express confidence, strength, and individuality.
            </p>
          </div>

          
          <div className="bg-white rounded-2xl shadow-md shadow-black p-8 hover:shadow-lg transition">
            <ShoppingBag className="w-10 h-10 text-pink-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
            <p className="text-gray-600">
              We care for the planet — using ethical sourcing and eco-friendly materials wherever possible.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
