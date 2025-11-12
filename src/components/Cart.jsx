import { useCart } from "./UseCart";

 

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, totalPrice } = useCart();

  return (
    <div className="p-4 mt-14 bg-gray-100 h-screen overflow-y-auto">
      <h2 className="text-2xl font-bold mb-4">Cart Items</h2>

      {cartItems.length === 0 && (
        <p className="text-center text-gray-500">Cart is Empty</p>
      )}

      <div className="grid gap-4">
        {cartItems.map(item => (
          <div key={item.id} className="bg-white p-3 rounded-xl shadow flex gap-4">
            
            <img src={item.image} className="w-24 h-24 object-contain" />

            <div className="w-2/4">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-teal-700 font-bold">₹ {item.price}</p>
            </div>

            <div className="flex flex-col items-end">
              <button
                className="text-red-600 text-sm"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>

              <div className="flex items-center gap-2 mt-2">
                <button onClick={() => updateQty(item.id, "dec")} className="px-2 bg-gray-200 rounded">
                  -
                </button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, "inc")} className="px-2 bg-gray-200 rounded">
                  +
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Bottom Total */}
      <div className="fixed bottom-0 left-0 w-full bg-white shadow-lg p-4 flex justify-between">
        <p className="text-xl font-bold">Total: ₹ {totalPrice.toFixed(2)}</p>
        <button className="bg-teal-700 text-white px-6 py-2 rounded-lg">
          Checkout
        </button>
      </div>
    </div>
  );
};
export default Cart
























/////////////////
// import React from "react";
// import { useCart } from "./CartContext";


// function Cart() {
//   const { cartItems, removeFromCart } = useCart();

//   return (
//     <div className="p-5">
//       <h2 className="text-2xl font-bold mb-5">Cart Items</h2>

//       {cartItems.length === 0 && (
//         <p className="text-gray-500 text-center">No items added yet.</p>
//       )}

//       {cartItems.map((item) => (
//         <div key={item.id} className="flex justify-between bg-white p-3 shadow mb-3 rounded">
//           <p>{item.title}</p>
//           <button
//             onClick={() => removeFromCart(item.id)}
//             className="bg-red-500 text-white px-3 py-1 rounded"
//           >
//             Remove
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Cart;