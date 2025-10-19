import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "Dress",
    price: "$12.99",
    image: "https://i.pinimg.com/1200x/3d/37/0d/3d370d8d4e15bd13678d46396f9af94e.jpg",
    size: "S / M / L",
  },
  {
    id: 2,
    name: "Dress",
    price: "$12.99",
    image: "https://i.pinimg.com/1200x/25/42/6a/25426a83b082e105d7d201920b439a95.jpg",
    size: "S / M / L",
  },
  {
    id: 3,
    name: "Dress",
    price: "$14.99",
    image: "https://i.pinimg.com/1200x/ad/2a/c4/ad2ac400c48cf8cbe3cf4832be6f243c.jpg",
    size: "S / M / L",
  },
  {
    id: 4,
    name: "Set Top & Skirt",
    price: "$14.99",
    image: "https://i.pinimg.com/1200x/41/41/1f/41411fdf0cd1c4b01df2b478b1d09c77.jpg",
    size: "S / M / L",
  },
  {
    id: 5,
    name: "Set Top & Skirt",
    price: "$12.99",
    image: "https://i.pinimg.com/1200x/ef/eb/90/efeb9047a4e3e25249a1156e317bc1c0.jpg",
    size: "S / M / L",
  },
  {
    id: 6,
    name: "Set Top & Skirt",
    price: "$16.99",
    image: "https://i.pinimg.com/1200x/48/9b/f9/489bf95286565f6f5e966242c87d7ea5.jpg",
    size: "S / M / L",
  },
  {
    id: 7,
    name: "Dress",
    price: "$14.99",
    image: "https://i.pinimg.com/1200x/0e/a6/c6/0ea6c61b6b28e9e99bf18be5a55784ae.jpg",
    size: "S / M / L",
  },
  {
    id: 8,
    name: "Dress",
    price: "$15.99",
    image: "https://i.pinimg.com/1200x/80/62/b8/8062b8418a8de808184ed796ee9790e3.jpg",
    size: "S / M / L",
  },
  {
    id: 9,
    name: "Dress",
    price: "$14.99",
    image: "https://i.pinimg.com/1200x/40/1f/ff/401fff1becea5016f4509f51307859dd.jpg",
    size: "S / M / L",
  },
  {
    id: 10,
    name: "Dress",
    price: "$13.99",
    image: "https://i.pinimg.com/1200x/ab/04/e3/ab04e37aa24e0c52193f77c3dd6d88f3.jpg",
    size: "S / M / L",
  },
  {
    id: 11,
    name: "Dress",
    price: "$17.99",
    image: "https://i.pinimg.com/1200x/2e/8e/38/2e8e38fb376910e68b22576b79cf9109.jpg",
    size: "S / M / L",
  },
  {
    id: 12,
    name: "Dress",
    price: "$12.99",
    image: "https://i.pinimg.com/1200x/6a/ee/aa/6aeeaa13ab38bc1a1e5e0ee6668d6191.jpg",
    size: "S / M / L",
  },
  {
    id: 13,
    name: "Dress",
    price: "$16.99",
    image: "https://i.pinimg.com/1200x/9a/22/ec/9a22eca64cd274ef00b6ec83750918df.jpg",
    size: "S / M / L",
  },
  {
    id: 14,
    name: "Dress",
    price: "$12.99",
    image: "https://i.pinimg.com/736x/84/a9/be/84a9bed25970d61c6c489ccbbaa483b2.jpg",
    size: "S / M / L",
  },
  {
    id: 15,
    name: "Set Top & Skirt",
    price: "$14.99",
    image: "https://i.pinimg.com/1200x/33/6c/7d/336c7d3c1d9aa45e3acc2854c003b21a.jpg",
    size: "S / M / L",
  },
  {
    id: 16,
    name: "Dress",
    price: "$14.99",
    image: "https://i.pinimg.com/1200x/14/78/ae/1478ae4ffa0f997e921accde045b5fb3.jpg",
    size: "S / M / L",
  },
  {
    id: 17,
    name: "Set Top & Skirt",
    price: "$13.99",
    image: "https://i.pinimg.com/1200x/ef/2e/e2/ef2ee298e03dd5430275b9b4de77a3e5.jpg",
    size: "S / M / L",
  },
  {
    id: 18,
    name: "Dress",
    price: "$12.99",
    image: "https://i.pinimg.com/1200x/8e/4b/bd/8e4bbd9bf6e935f50104130b39f4f855.jpg",
    size: "S / M / L",
  },
  {
    id: 19,
    name: "Dress",
    price: "$13.99",
    image: "https://i.pinimg.com/736x/0d/8c/46/0d8c466eaf3e4704d946802d53be9c27.jpg",
    size: "S / M / L",
  },
  {
    id: 20,
    name: "Dress",
    price: "$16.99",
    image: "https://i.pinimg.com/1200x/ad/3f/23/ad3f23cce56b5726b718959b4b517c24.jpg",
    size: "S / M / L",
  },
  {
    id: 21,
    name: "Dress",
    price: "$15.99",
    image: "https://i.pinimg.com/1200x/ab/53/17/ab5317151c1a86a496f07eb652d34cc5.jpg",
    size: "S / M / L",
  },
  {
    id: 22,
    name: "Set Top & Skirt",
    price: "$14.99",
    image: "https://i.pinimg.com/1200x/83/e6/4e/83e64e3b9aa8f20962c4feddd08fa448.jpg",
    size: "S / M / L",
  },
  {
    id: 23,
    name: "Dress",
    price: "$15.99",
    image: "https://i.pinimg.com/1200x/fc/dc/bd/fcdcbd17dabf5238954c3b8ed3ab1993.jpg",
    size: "S / M / L",
  },
  {
    id: 24,
    name: "Dress",
    price: "$13.99",
    image: "https://i.pinimg.com/1200x/09/2a/e6/092ae65b6f04c361134a8207f0daa40e.jpg",
    size: "S / M / L",
  },
  {
    id: 25,
    name: "Set Top & Skirt",
    price: "$15.99",
    image: "https://i.pinimg.com/1200x/9d/b9/69/9db969cc4d0ca248b746eecf872bdab5.jpg",
    size: "S / M / L",
  },
  {
    id: 27,
    name: "Dress",
    price: "$17.99",
    image: "https://i.pinimg.com/736x/95/cf/d1/95cfd1257af0ce4789496f995a411dd6.jpg",
    size: "S / M / L",
  },
  {
    id: 28,
    name: "Set Top & Skirt",
    price: "$15.99",
    image: "https://i.pinimg.com/1200x/52/91/b2/5291b29ae86026dc279af7e5f7791545.jpg",
    size: "S / M / L",
  },  
  {
    id: 29,
    name: "Set Top & Skirt",
    price: "$16.99",
    image: "https://i.pinimg.com/1200x/bf/52/7a/bf527a2eb5caef5ce18ba31a657a907b.jpg",
    size: "S / M / L",
  },
  {
    id: 30,
    name: "Dress",
    price: "$13.99",
    image: "https://i.pinimg.com/1200x/e5/7e/c9/e57ec9faccb57438b17fee3c81bc0fc1.jpg",
    size: "S / M / L",
  },
  {
    id: 31,
    name: "Dress",
    price: "$14.99",
    image: "https://i.pinimg.com/1200x/b8/c9/7e/b8c97e6582d870610752c337d4d7d389.jpg",
    size: "S / M / L",
  },  
  {
    id: 32,
    name: "Dress",
    price: "$16.99",
    image: "https://i.pinimg.com/1200x/01/9e/e2/019ee25fcc5eab6f91fd5f95d37716a1.jpg",
    size: "S / M / L",
  },
  {
    id: 33,
    name: "Dress",
    price: "$14.99",
    image: "https://i.pinimg.com/1200x/0e/84/34/0e84342714429e86eff482d14c32676e.jpg",
    size: "S / M / L",
  },
  {
    id: 34,
    name: "Dress",
    price: "$15.99",
    image: "https://i.pinimg.com/1200x/7d/23/de/7d23decd36289bd45e291a3d7027f019.jpg",
    size: "S / M / L",
  },  
  
];

const Shop = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Our Collection 
      </h1>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Shop;
