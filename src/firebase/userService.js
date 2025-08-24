// firebase/userService.js
import { 
  collection, 
  getDocs,
  query,
  orderBy 
} from 'firebase/firestore';
import { db } from './firebase';

const COLLECTION_NAME = 'users';

// Get all users
export const getAllUsers = async () => {
  try {
    const querySnapshot = await getDocs(
      query(collection(db, COLLECTION_NAME))
    );
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

// Get user statistics
export const getUserStats = async () => {
  try {
    const users = await getAllUsers();
    
    const stats = {
      totalUsers: users.length,
    };
    
    return stats;
  } catch (error) {
    console.error('Error fetching user stats:', error);
    throw error;
  }
};
