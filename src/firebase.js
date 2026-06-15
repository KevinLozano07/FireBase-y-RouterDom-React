import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyBaoIHibUqbw38GTi3Z3uftMzzJHca98y0",
    authDomain: "prueba-firebase-kevinlozano.firebaseapp.com",
    projectId: "prueba-firebase-kevinlozano",
    storageBucket: "prueba-firebase-kevinlozano.firebasestorage.app",
    messagingSenderId: "459791119127",
    appId: "1:459791119127:web:0db9c6850a18cdc2c33d52",
    measurementId: "G-J0WVS29VR5"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);