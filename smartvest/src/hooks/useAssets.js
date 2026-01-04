import { useEffect } from 'react';
import { onSnapshot, collection, query } from 'firebase/firestore';
import { db, auth } from '../config/firebase';
import { useStore } from '../store/useStore';
import { onAuthStateChanged  }  from 'firebase/auth';

/**
 * Custom hook to listen for reacl-time changes to the user's assets in FireStore
 * and update the Zustand Store.
 */

export const useAssets = () => {
    // Get the action to update the store and the loading state setter.
    const setAssets =  useStore(state => state.setAssets);
    const setLoading = useStore(state => state.setLoading);

    useEffect(() => {
        let unsubscribeAuth;
        let unsubscribeSnapshot;

        setLoading(true);

        // 1. Listen for Auth state change(ensure we have a user).
        unsubscribeAuth = onAuthStateChanged(auth, (user) => {
            if(user) {
                // 2. Define the Firestore path: /users/{userId}/assets
                const assetRef = collection(db, "users", user.uid, "assets");
                const q = query(assetRef);

                // 3. Set up the real-time listener (onSnapshot)
                unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
                    const assets = [];
                    snapshot.forEach((doc) => {
                        // Add Firestore document ID to the asset object
                        assets.push({ id:doc.id, ...doc.data() });
                    });
                    // 4. Pass the raw data to the Zustand store for processing (DSA logic).
                    setAssets(assets);
                }, (error) => {
                    console.error("Firestore assets listener error:", error);
                    setLoading(false);
                }
            );
            } else{
                // User logged out or initialization failed
                setAssets([]);
                setLoading(false);
            }
        });

        // Cleanup function: stop listening when the component unmounts
        return () => {
            if (unsubscribeAuth) unsubscribeAuth();
            if (unsubscribeSnapshot) unsubscribeSnapshot();
        };
    }, [setAssets, setLoading]); // Depend on Zustand action
};