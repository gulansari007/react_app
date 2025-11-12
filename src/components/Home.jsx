import React from "react";
import { auth } from "../Firebase";
import { signOut } from "firebase/auth";

function UserDetail({ user }) {

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h2>Welcome {user.displayName}</h2>
      <img src={user.photoURL} alt="profile" width={80} />
      <p>Email: {user.email}</p>

      <button onClick={() => signOut(auth)}>Logout</button>
    </div>
  );
}
export default UserDetail








// import { onAuthStateChanged } from "firebase/auth";
// import { auth } from "../Firebase";
// import { useEffect, useState } from "react";

// const Home = () => {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//     });
//   }, []);

//   return (
//     <div>
//       {user ? (
//         <h2>Welcome {user.email}</h2>
//       ) : (
//         <h2>Please login</h2>
//       )}
//     </div>
//   );
// };

// export default Home;
