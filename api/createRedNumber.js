import { initializeApp, applicationDefault, firestore } from 'firebase-admin';

// Initialize Firebase Admin SDK
initializeApp({
  credential: applicationDefault(),
});

// Firestore instance to interact with the database
const db = firestore();

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      // Extract user details from the request body
      const { email, phoneNumber, uid } = req.body;

      // Ensure all required fields are provided
      if (!email || !phoneNumber || !uid) {
        return res.status(400).json({ error: 'Missing user data' });
      }

      // Generate a random 7-digit Red Number starting with '69'
      const redNumber = `69${Math.floor(1000000 + Math.random() * 9000000)}`;

      // Create user profile data to save in Firestore
      const userProfile = {
        userId: uid,
        email: email,
        phoneNumber: phoneNumber,
        redNumber: redNumber,
        status: 'active',
        timestamp: new Date(),
        lastConnection: null, // First connection will set this
        isConnected: false, // Initially set to false
      };

      // Save user profile data to Firestore
      await db.collection('profile').doc(uid).set(userProfile);

      // Return the Red Number in the response
      return res.status(200).json({ redNumber: redNumber, message: 'Red number assigned successfully' });
    } catch (error) {
      console.error('Error assigning red number:', error);
      return res.status(500).json({ error: 'Unable to assign red number' });
    }
  } else {
    // Only accept POST requests
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
}
