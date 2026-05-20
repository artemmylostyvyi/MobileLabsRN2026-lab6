import React, {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendPasswordResetEmail,
    deleteUser,
    EmailAuthProvider,
    reauthenticateWithCredential,
} from 'firebase/auth';

import {
    doc,
    setDoc,
    getDoc,
    deleteDoc,
} from 'firebase/firestore';

import {
    auth,
    db,
} from '../firebase/config';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const register = async (email, password) => {
        const result = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        await setDoc(doc(db, 'users', result.user.uid), {
            uid: result.user.uid,
            email: result.user.email,
            name: '',
            age: '',
            city: '',
        });

        return result.user;
    };

    const login = async (email, password) => {
        const result = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        return result.user;
    };

    const logout = async () => {
        await signOut(auth);
    };

    const resetPassword = async (email) => {
        await sendPasswordResetEmail(auth, email);
    };

    const getUserProfile = async () => {
        if (!auth.currentUser) {
            return null;
        }

        const userRef = doc(db, 'users', auth.currentUser.uid);
        const snapshot = await getDoc(userRef);

        if (snapshot.exists()) {
            return snapshot.data();
        }

        return null;
    };

    const updateUserProfile = async (profileData) => {
        if (!auth.currentUser) {
            return;
        }

        const uid = auth.currentUser.uid;

        await setDoc(
            doc(db, 'users', uid),
            {
                uid: uid,
                email: auth.currentUser.email,
                ...profileData,
            },
            {
                merge: true,
            }
        );
    };

    const removeAccount = async (password) => {
        if (!auth.currentUser) {
            return;
        }

        const currentUser = auth.currentUser;

        const credential = EmailAuthProvider.credential(
            currentUser.email,
            password
        );

        await reauthenticateWithCredential(
            currentUser,
            credential
        );

        await deleteDoc(
            doc(db, 'users', currentUser.uid)
        );

        await deleteUser(currentUser);
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(
            auth,
            (firebaseUser) => {
                setUser(firebaseUser);
                setLoading(false);
            }
        );

        return unsubscribe;
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login,
                logout,
                resetPassword,
                getUserProfile,
                updateUserProfile,
                removeAccount,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}