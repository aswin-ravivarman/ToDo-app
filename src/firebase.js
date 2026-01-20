import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDOdRv-JWBP2eEbZrut2erBQXjJx_uCu5E",
  authDomain: "my-first-app-aa5a6.firebaseapp.com",
  projectId: "my-first-app-aa5a6",
  storageBucket: "my-first-app-aa5a6.firebasestorage.app",
  messagingSenderId: "467789183648",
  appId: "1:467789183648:web:91b90c015af83c8226a7c5"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
