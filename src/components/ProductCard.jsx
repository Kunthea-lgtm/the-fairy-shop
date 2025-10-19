import React from "react";
import {  ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

const ProductCard = ({ product }) => {
  return (
    <motion.div
      className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition-transform duration-300 hover:-translate-y-2"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.03 }}
    >
      {/* Product Image */}
      <motion.img
        src={product.image}
        alt={product.name}
        className="w-full h-110 object-cover"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
      />

      {/* Product Info */}
      <div className="p-5 flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-gray-800">
          {product.name}
        </h2>
        <p className="text-pink-500 font-medium">{product.price}</p>
        <p className="text-sm text-gray-500">Size: {product.size}</p>

        <motion.button
          whileHover={{
            scale: 1.05,

          }}
          whileTap={{ scale: 0.95 }}
          className="mt-3 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full flex items-center justify-center gap-2 transition"
        > 
          <ShoppingCart className="w-5 h-5" />
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
