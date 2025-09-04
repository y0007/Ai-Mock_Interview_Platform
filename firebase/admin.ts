// import admin from 'firebase-admin';

// // Initialize Firebase Admin SDK
// function initFirebaseAdmin() {
//   if (!admin.apps.length) {
//     const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

//     if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_CLIENT_EMAIL || !privateKey) {
//       throw new Error('Missing Firebase configuration environment variables');
//     }

//     admin.initializeApp({
//       credential: admin.credential.cert({
//         projectId: process.env.FIREBASE_PROJECT_ID,
//         clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
//         privateKey: privateKey,
//       }),
//       projectId: process.env.FIREBASE_PROJECT_ID,
//     });
//   }
  
//   return admin;
// }

// // Initialize and export the admin instance
// const firebaseAdmin = initFirebaseAdmin();

// export { firebaseAdmin as admin };
// export default firebaseAdmin;

import admin from 'firebase-admin';

// Initialize Firebase Admin SDK
function initFirebaseAdmin() {
  if (!admin.apps.length) {
    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

    if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_CLIENT_EMAIL || !privateKey) {
      throw new Error('Missing Firebase configuration environment variables');
    }

    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: privateKey,
      }),
      projectId: process.env.FIREBASE_PROJECT_ID,
    });
  }
  
  return admin;
}

// Initialize and export the admin instance
const firebaseAdmin = initFirebaseAdmin();

// Export individual services
export const auth = firebaseAdmin.auth();
export const db = firebaseAdmin.firestore();
export { firebaseAdmin as admin };
export default firebaseAdmin;