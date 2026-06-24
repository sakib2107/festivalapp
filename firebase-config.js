import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAo_FdNDhV_2S4DC3GPArga4YVsKwZ1tsA",
  authDomain: "festival-3c442.firebaseapp.com",
  projectId: "festival-3c442",
  storageBucket: "festival-3c442.firebasestorage.app",
  messagingSenderId: "434936864033",
  appId: "1:434936864033:web:fe37b115846477ccb23260",
  measurementId: "G-73EBFKZLRC"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);

export {
  db,
  auth
};