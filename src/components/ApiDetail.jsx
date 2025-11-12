import React, { useEffect, useState } from "react";
import {  useParams } from "react-router-dom";
import { useCart } from "./UseCart";

function ApiDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  // navigate cart
  // const navigate = useNavigate()

  // function toCart(){
  //   navigate("./Cart.jsx")
  // }

  // add to cart

  const { addToCart } = useCart();  // ✅ cart context

  const handleAdd = () => {
    addToCart(item);
    alert("Item added to cart ✅");
  };

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then((data) => {
        setItem(data);
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <div className="h-screen flex justify-center items-center text-lg font-semibold">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-200 to-gray-300 flex justify-center p-4 mt-15">
      <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-3xl grid md:grid-cols-2 gap-6">

        {/* Product Image */}
        <div className="flex justify-center items-center">
          <img
            src={item.image}
            alt={item.title}
            className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-lg"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{item.title}</h2>

          <p className="text-gray-600 mt-3 text-sm md:text-base">{item.description}</p>

          <p className="text-3xl font-bold text-blue-600 mt-5">${item.price}</p>

          <p className="text-gray-700 font-medium mt-2">Category: <span className="text-gray-900">{item.category}</span></p>
          <p className="text-gray-700">Product ID: {item.id}</p>

          <button
          onClick={()=> {handleAdd()}}
            className="mt-5 w-full md:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition"
          >
            Add to Cart
          </button>
          {/*  */}
          {/* <button
           onClick={()=> {toCart();
           navigate("./Cart.jsx")
           }}
           className="bg-gray-500 mt-7 rounded-2xl h-12">
            show
          </button> */}
        </div>

      </div>
    </div>
  );
}

export default ApiDetail;
