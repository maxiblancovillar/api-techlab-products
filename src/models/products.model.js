import { db } from '../config/firebase.js';
import { collection, getDocs, getDoc, doc, addDoc, deleteDoc, updateDoc } from 'firebase/firestore';

const productsCollection = collection(db, 'products');

export const ProductsModel = {

    // Obtener todos los productos
    getAll: async () => {
        const querySnapshot = await getDocs(productsCollection);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    },

    // Obtener un producto por ID
    getById: async (id) => {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        
        if (!docSnap.exists()) return null;
        
        return { id: docSnap.id, ...docSnap.data() };
    },

    // Crear un nuevo producto
    create: async (productData) => {
        const docRef = await addDoc(productsCollection, productData);
        return { id: docRef.id, ...productData };
    },

    // Eliminar un producto por ID
    delete: async (id) => {
        const docRef = doc(db, 'products', id);
        await deleteDoc(docRef);
        return true;
    },

    // Buscador por nombre exacto (mételo dentro de ProductsModel)
    getByExactName: async (nombre) => {
        const querySnapshot = await getDocs(productsCollection);
        // Recorre los documentos y busca si alguno coincide ignorando mayúsculas/minúsculas
        const found = querySnapshot.docs.find(doc => doc.data().nombre.toLowerCase() === nombre.toLowerCase());
        
        if (!found) return null;
        return { id: found.id, ...found.data() };
    },
    // Actualizar un producto por ID
    update: async (id, updatedData) => {
        const docRef = doc(db, 'products', id);
        await updateDoc(docRef, updatedData);
        return { id, ...updatedData };
    }
};