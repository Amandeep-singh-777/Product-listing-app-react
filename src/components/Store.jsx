import React, { useState } from "react";
import products from "./Products"


function Store() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("all");

  let filteredProducts = products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => (category === "all" ? true : p.category === category));

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="bg-linear-to-br from-gray-100 to-gray-200 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-5xl font-extrabold text-left flex justify-start ml-10 mb-10 bg-linear-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
          Product Store
        </h1>

        <div className="backdrop-blur-md flex justify-end bg-white/70 shadow-lg rounded-xl p-4 flex-col md:flex-row gap-4 mb-10">
          <input
            type="text"
            placeholder=" Search product..."
            className="border p-2 rounded-lg w-full md:w-1/3 focus:ring-2 focus:ring-blue-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort by Price</option>
            <option value="low">Low to High</option>
            <option value="high">High to Low</option>
          </select>

          <select
            className="border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition duration-300 overflow-hidden"
            >
              <div className="overflow-hidden">
                <img
                  src={product.imageSrc}
                  alt={product.name}
                  className="h-72 w-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {product.name}
                </h3>

                <span className="inline-block mt-1 text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                  {product.category}
                </span>

                <div className="flex justify-between items-center mt-4">
                  <p className="text-xl font-bold text-gray-900">
                    ₹{product.price}
                  </p>

                  <button className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700 transition">
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Store;
