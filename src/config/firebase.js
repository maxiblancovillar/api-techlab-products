import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import dotenv from "dotenv";

// Carga las variables del archivo .env para que process.env tenga acceso a ellas
dotenv.config();

// Tu configuración de Firebase mapeada de forma segura mediante variables de entorno
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firestore (La base de datos en la nube que nos pide el proyecto)
const db = getFirestore(app);

// Exportamos 'db' para que la capa de Modelos la consuma de forma limpia
export { db };