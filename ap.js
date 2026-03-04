import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  onSnapshot, 
  deleteDoc, 
  doc 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔥 YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const quoteInput = document.getElementById("quoteInput");
const addQuoteBtn = document.getElementById("addQuote");
const quotesContainer = document.getElementById("quotesContainer");
const loader = document.getElementById("loader");

const quotesRef = collection(db, "quotes");

// Add Quote
addQuoteBtn.addEventListener("click", async () => {
  if (quoteInput.value.trim() === "") return;

  loader.style.display = "block";

  await addDoc(quotesRef, {
    text: quoteInput.value,
    createdAt: new Date()
  });

  quoteInput.value = "";
  loader.style.display = "none";
});

// Real-time Fetch
onSnapshot(quotesRef, (snapshot) => {
  quotesContainer.innerHTML = "";

  snapshot.forEach((docSnap) => {
    const quoteCard = document.createElement("div");
    quoteCard.className = "quote-card";

    quoteCard.innerHTML = `
      <span>${docSnap.data().text}</span>
      <button class="delete-btn" data-id="${docSnap.id}">Delete</button>
    `;

    quotesContainer.appendChild(quoteCard);
  });
});

// Delete Quote
quotesContainer.addEventListener("click", async (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const id = e.target.getAttribute("data-id");
    await deleteDoc(doc(db, "quotes", id));
  }
});