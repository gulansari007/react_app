import React, { useState } from "react";
import Modal from "react-modal";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Firebase";

Modal.setAppElement("#root"); 

const SignUpModal = () => {
  const [open, setOpen] = useState(false);
  //
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("✅ Login Successful!");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      {/* BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
      >
        Open SignUp
      </button>
       {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

      {/* MODAL */}
      <Modal
        isOpen={open}
        onRequestClose={() => setOpen(false)}
        className="bg-white p-8 rounded-xl w-full max-w-sm mx-auto shadow-xl outline-none"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Create Account</h2>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
        onClick={()=> {handleLogin()}}
         className="w-full mt-5 bg-blue-600 text-white py-2 rounded-lg">
          Sign Upppp
        </button>

        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          className="w-full mt-3 bg-gray-200 text-gray-700 py-2 rounded-lg"
        >
          Cancel
        </button>
      </Modal>
    </div>
  );
};

export default SignUpModal;


// import React from "react";

// const SignUp = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-sm">

//         <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
//           Create Account
//         </h2>

//         <div className="space-y-4">
//           <input
//             type="text"
//             placeholder="Email"
//             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//           />
//         </div>

//         <button
//           className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-lg transition"
//         >
//           Sign Up
//         </button>

//       </div>
//     </div>
//   );
// };

// export default SignUp;

