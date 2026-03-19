// ============================================================
//  IMPORTANT: Replace the values below with YOUR Firebase
//  project's configuration keys from the Firebase Console.
//  (Project Settings > General > Your apps > SDK setup)
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { getAuth }        from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";
import { getFirestore }   from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDmPy6yLKFKb9vb80_ln5g7EvcDh6t9U0A",
  authDomain: "calss-1d3d2.firebaseapp.com",
  projectId: "calss-1d3d2",
  storageBucket: "calss-1d3d2.firebasestorage.app",
  messagingSenderId: "509104951425",
  appId: "1:509104951425:web:7aad00a7525fda114c3d80",
  measurementId: "G-E3CFFT4T12"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getFirestore(app);
