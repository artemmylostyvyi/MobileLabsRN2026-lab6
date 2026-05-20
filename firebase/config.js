import { initializeApp } from 'firebase/app';

import {
    initializeAuth,
    getReactNativePersistence,
} from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';

import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
    apiKey: "AIzaSyAwimDv50tAMKWTX2d0s3_5ebfDy6MOnWE",
    authDomain: "lab6-auth-f7df2.firebaseapp.com",
    projectId: "lab6-auth-f7df2",
    storageBucket: "lab6-auth-f7df2.firebasestorage.app",
    messagingSenderId: "856390780942",
    appId: "1:856390780942:web:f4b6a074a436b0d59e145f",
    measurementId: "G-NMMTX7DS61"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);