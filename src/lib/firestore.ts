import { db } from './firebase';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  serverTimestamp,
  query,
  orderBy
} from 'firebase/firestore';
import type { FavoriteHadith } from './types';
import { hadiths } from './hadith-data';

const hadithMap = new Map(hadiths.map(h => [h.id, h]));

// Favorites
export const addFavorite = async (userId: string, hadithId: number) => {
  const favoriteRef = doc(db, 'users', userId, 'favorites', hadithId.toString());
  await setDoc(favoriteRef, { 
      id: hadithId,
      note: '',
      addedAt: serverTimestamp() 
    });
};

export const removeFavorite = async (userId: string, hadithId: number) => {
  const favoriteRef = doc(db, 'users', userId, 'favorites', hadithId.toString());
  await deleteDoc(favoriteRef);
};

export const getFavoriteHadiths = async (userId: string): Promise<FavoriteHadith[]> => {
    const favoritesRef = collection(db, 'users', userId, 'favorites');
    const q = query(favoritesRef, orderBy('addedAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const favs: FavoriteHadith[] = [];
    querySnapshot.forEach((doc) => {
        const data = doc.data();
        const hadithData = hadithMap.get(data.id);
        if (hadithData) {
            favs.push({
                ...hadithData,
                note: data.note || '',
                addedAt: data.addedAt?.toDate() || new Date()
            });
        }
    });
    return favs;
};


// Notes
export const updateNote = async (userId: string, hadithId: number, note: string) => {
    const favoriteRef = doc(db, 'users', userId, 'favorites', hadithId.toString());
    await setDoc(favoriteRef, { note }, { merge: true });
};
