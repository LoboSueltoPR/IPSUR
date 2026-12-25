// ============================================
// CONFIGURACION DE FIREBASE
// ============================================

const firebaseConfig = {
  apiKey: "AIzaSyCsfUga9tqGHgY_tOKuUocvIn7imx64K4M",
  authDomain: "ipsur-c3c13.firebaseapp.com",
  projectId: "ipsur-c3c13",
  storageBucket: "ipsur-c3c13.firebasestorage.app",
  messagingSenderId: "783782032122",
  appId: "1:783782032122:web:2ea258d0da6406f0934f43",
  measurementId: "G-8JHRPSH4TW"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
