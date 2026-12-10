import { getApps, initializeApp } from 'firebase/app';
import { collection, getDocs, getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

export async function getReports() {
  const missingValues = Object.entries(firebaseConfig)
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missingValues.length > 0) {
    throw new Error(`Configure as variáveis do Firebase no arquivo .env.local: ${missingValues.join(', ')}`);
  }

  const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  const database = getFirestore(app);
  const reportsSnapshot = await getDocs(collection(database, 'reports'));

  return reportsSnapshot.docs.map((document) => ({
    ...document.data(),
    id: document.id
  }));
}
