import React, { useEffect, useState } from "react";
import { auth } from "../Firebase";
import { onAuthStateChanged } from "firebase/auth";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  if (!user) {
    return <h2 className="text-center mt-32">Loading Profile...</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6 mt-12">
      
      {/* Profile Card */}
      <div className="bg-white shadow-xl rounded-xl p-6 w-full max-w-md text-center">
        
        {/* Dynamic Profile Image */}
        <img
          src={user.photoURL}
          alt=""
          className="w-28 h-28 rounded-full mx-auto border-4 border-blue-500"
        />

        {/* Dynamic Name & Email */}
        <h2 className="text-2xl font-bold mt-4 text-gray-800">
          {user.displayName}
        </h2>
        <p className="text-gray-500">{user.email}</p>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg mt-5 hover:bg-blue-700">
          Edit Profile
        </button>
      </div>

      {/* Details Section */}
      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-md mt-4 space-y-3">
        <h3 className="text-lg font-semibold text-gray-700">User Details</h3>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-600">Phone:</span>
          <span className="font-medium">{user.phoneNumber || "Not Provided"}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-600">Provider:</span>
          <span className="font-medium">{user.providerData[0].providerId}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-600">User ID:</span>
          <span className="font-medium">{user.uid}</span>
        </div>
      </div>
    </div>
  );
};

export default Profile;
