import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function ApiData() {

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const navigate = useNavigate()

  function toPage(id) {
    navigate(`/product/${id}`)


  }


  const url = "https://fakestoreapi.com/products"

  useEffect(() => {
    fetch(url).then((res) => {
      if (!res.ok) {
        throw new Error(`error,${res.status}`)
      }
      return res.json()

    }).then((ApiData) => {
      setData(ApiData)
      setError(null)

    }).catch((err) => {
      console.error('error', err)
    }).finally(() => {
      setLoading(false)
    })
  }, []);

  if (loading) return <p className="h-screen flex items-center justify-center">Loading...</p>
  if (error) return <p className="h-screen flex items-center justify-center">Error: {error}</p>



  return (
    <>
      <div className="min-h-screen bg-gray-100 py-10 px-5">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          {/* Store */}
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {data.map((item) => (
            <div
              key={item.id}
              onClick={() => { toPage(item.id) }}

              className="bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300 p-5 flex flex-col items-center h-full"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-40 h-40 object-contain mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800 text-center mb-2 line-clamp-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 text-center line-clamp-3 mb-3">
                {item.description}
              </p>
              <div className="w-full text-left text-gray-700 text-sm mb-2">
                <p>
                  <span className="font-semibold text-gray-800">ID:</span> {item.id}
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Category:</span>{" "}
                  {item.category}
                </p>
              </div>
              {/*  */}
              <div className="w-full flex justify-between items-center p-2 pb-1">
    <div className="flex-none bg-gray-500 p-1 rounded-xl">
      <p className="text-white font-bold text-lg m-0">${item.price}</p>
    </div>

    <button onClick={() => { toPage() }}>
      <div className="flex-none bg-blue-500 p-1 rounded-xl hover:bg-gray-700 hover:scale-105 hover:shadow-xl hover:transition-all hover:duration-300 pb-1">
        <p className="text-white font-bold text-lg m-0 px-3">Add</p>
      </div>
    </button>
              </div>



              {/*  */}
            </div>
          ))}
        </div>
      </div>
      {/* footer */}
       <div>
   <footer class="bg-gray-900 text-white py-10 px-6">
  <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

    {/* <!-- Brand & Info --> */}
    <div>
      <h2 class="text-2xl font-bold">ShopEase</h2>
      <p class="text-gray-400 mt-3">
        Your trusted online store for all products at the best price.
      </p>
      <div class="flex space-x-4 mt-4">
        <a href="#" class="text-gray-400 hover:text-white">Facebook</a>
        <a href="#" class="text-gray-400 hover:text-white">Instagram</a>
        <a href="#" class="text-gray-400 hover:text-white">Twitter</a>
      </div>
    </div>

    {/* <!-- Customer Service --> */}
    <div>
      <h3 class="text-xl font-semibold mb-4">Customer Service</h3>
      <ul class="space-y-2 text-gray-400">
        <li><a href="#" class="hover:text-white">Help & FAQ</a></li>
        <li><a href="#" class="hover:text-white">Return Policy</a></li>
        <li><a href="#" class="hover:text-white">Shipping Info</a></li>
        <li><a href="#" class="hover:text-white">Order Tracking</a></li>
      </ul>
    </div>

    {/* <!-- Shop Categories --> */}
    <div>
      <h3 class="text-xl font-semibold mb-4">Shop Categories</h3>
      <ul class="space-y-2 text-gray-400">
        <li><a href="#" class="hover:text-white">Electronics</a></li>
        <li><a href="#" class="hover:text-white">Clothing</a></li>
        <li><a href="#" class="hover:text-white">Home & Kitchen</a></li>
        <li><a href="#" class="hover:text-white">Sports & Fitness</a></li>
      </ul>
    </div>

    {/* <!-- Contact --> */}
    <div>
      <h3 class="text-xl font-semibold mb-4">Contact Us</h3>
      <p class="text-gray-400">📍 Mumbai, India</p>
      <p class="text-gray-400">📞 +91 9876543210</p>
      <p class="text-gray-400">✉️ support@shopease.com</p>
      <div class="flex mt-4 space-x-2">
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Visa_Logo.png" class="w-10 bg-white p-1 rounded" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" class="w-10 bg-white p-1 rounded" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/UPI-Logo-vector.svg" class="w-10 bg-white p-1 rounded" />
      </div>
    </div>

  </div>

  <div class="border-t border-gray-700 mt-10 pt-4 text-center text-gray-500 text-sm">
    © 2025 ShopEase. All rights reserved.
  </div>
</footer>


      
    </div>
    </>







  )
}

export default ApiData