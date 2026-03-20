import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBO_zrALa_-_WuNAsE4vmk6SYWG8kT5O-4",
  authDomain: "fluxy-b0546.firebaseapp.com",
  projectId: "fluxy-b0546",
  storageBucket: "fluxy-b0546.firebasestorage.app",
  messagingSenderId: "933372192607",
  appId: "1:933372192607:web:9c3484109b3a1824cc38ea"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);