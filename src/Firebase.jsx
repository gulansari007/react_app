import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAn3f_KIflUokuu03Eg5aFRYjUcBVXsZw8",
  authDomain: "responsive-f0611.firebaseapp.com",
  projectId: "responsive-f0611",
  storageBucket: "responsive-f0611.firebasestorage.app",
  messagingSenderId: "559926527572",
  appId: "1:559926527572:web:738a36ee77f9da53310fc1",
  measurementId: "G-X2110DWYQ6"
};

const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { provider, auth };
