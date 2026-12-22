// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDfrJQrRCfUo7RNo_Z0CIOc4KRAXqxqbSo",
  authDomain: "our-museum-5ced6.firebaseapp.com",
  projectId: "our-museum-5ced6",
  storageBucket: "our-museum-5ced6.firebasestorage.app",
  messagingSenderId: "1000984091902",
  appId: "1:1000984091902:web:a529530391e9c37af719af",
  measurementId: "G-SMWY010X91"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);