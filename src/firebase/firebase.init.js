// src/firebase/firebase.init.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBbRDKxuRGyh47ErpFJUY8qfVvQF7OPpZo",
  authDomain: "whereisit-7a2e4.firebaseapp.com",
  projectId: "whereisit-7a2e4",
  storageBucket: "whereisit-7a2e4.appspot.com",
  messagingSenderId: "449743981974",
  appId: "1:449743981974:web:e055cc2e22abbe8bd321b7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
