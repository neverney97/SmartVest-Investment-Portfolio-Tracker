// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCWnYqynxJg5zDwjEtFL8crX9xMBmltQIc",
  authDomain: "smartvest-7e6a9.firebaseapp.com",
  projectId: "smartvest-7e6a9",
  storageBucket: "smartvest-7e6a9.firebasestorage.app",
  messagingSenderId: "413120591660",
  appId: "1:413120591660:web:eea0dc16521dca9da81e89",
  measurementId: "G-KT6BRWXY9V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
