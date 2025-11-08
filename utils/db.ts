import { SavedContentItem } from '../types';

const DB_NAME = 'ChamchamContentDB';
const DB_VERSION = 1;
const STORE_NAME = 'savedContent';

let db: IDBDatabase;

export const initDB = (): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    if (db) {
      return resolve(true);
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = (event) => {
      console.error('Database error:', request.error);
      reject(false);
    };

    request.onsuccess = (event) => {
      db = request.result;
      resolve(true);
    };

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
      }
    };
  });
};

export const addContent = (content: string): Promise<number> => {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.add({ content: content, createdAt: new Date() });

    request.onsuccess = () => {
      resolve(request.result as number);
    };

    request.onerror = () => {
      console.error('Error adding content:', request.error);
      reject(request.error);
    };
  });
};

export const getAllContent = (): Promise<SavedContentItem[]> => {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();

    request.onsuccess = () => {
      // Sort by newest first
      const sortedResult = request.result.sort((a: SavedContentItem, b: SavedContentItem) => b.id - a.id);
      resolve(sortedResult);
    };

    request.onerror = () => {
      console.error('Error getting all content:', request.error);
      reject(request.error);
    };
  });
};

export const deleteContent = (id: number): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(id);

    request.onsuccess = () => {
      resolve(true);
    };

    request.onerror = () => {
      console.error('Error deleting content:', request.error);
      reject(false);
    };
  });
};
