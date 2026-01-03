import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyAebvKFfdjdNt-DXnrbrCb-_8UQKUOufDw",
  authDomain: "makeup-app-54e86.firebaseapp.com",
  projectId: "makeup-app-54e86",
  storageBucket: "makeup-app-54e86.firebasestorage.app",
  messagingSenderId: "1074619394832",
  appId: "1:1074619394832:web:77f59629ddabb6b746d395",
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
