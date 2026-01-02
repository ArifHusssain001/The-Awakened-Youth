// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDKuRTl2_IUSIVYKBfZyc8lNDDucdxRRHo",
  authDomain: "the-awakened-youth-95c56.firebaseapp.com",
  projectId: "the-awakened-youth-95c56",
  storageBucket: "the-awakened-youth-95c56.firebasestorage.app",
  messagingSenderId: "488264322292",
  appId: "1:488264322292:web:6258f168aad0581034a2a1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Data save karne ka function
async function saveData(name, message) {
    try {
        const docRef = await db.collection("posts").add({
            userName: name,
            userMessage: message,
            timestamp: new Date()
        });
        console.log("Data save ho gaya ID: ", docRef.id);
        alert("Aapka message live ho gaya!");
    } catch (error) {
        console.error("Error adding document: ", error);
    }
}
// Data dikhane ka function
function showData() {
    db.collection("posts").orderBy("timestamp", "desc").onSnapshot((snapshot) => {
        let listHtml = "";
        snapshot.forEach((doc) => {
            let data = doc.data();
            listHtml += `<div class="post-card">
                            <h3>${data.userName}</h3>
                            <p>${data.userMessage}</p>
                         </div>`;
        });
        document.getElementById("data-container").innerHTML = listHtml;
    });
}
// Page load hote hi data dikhao
showData();
document.getElementById("submitBtn").addEventListener("click", () => {
    const name = document.getElementById("nameInput").value; // Input field ki ID check karein
    const message = document.getElementById("messageInput").value; 
    saveData(name, message); // Jo function humne pehle banaya tha
});