import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyALcTLyNLO7BwU19SR0uBWBTLVIrODIUgk",
    authDomain: "tpfinal-2e09b.firebaseapp.com",
    projectId: "tpfinal-2e09b",
    storageBucket: "tpfinal-2e09b.firebasestorage.app",
    messagingSenderId: "27908185529",
    appId: "1:27908185529:web:63b9f024128ee1d3dd2a68",
    measurementId: "G-BR5Y2K9WZK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db}