import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAhgyJnTcbLKVXBv0p2YNYOCcpGliJNTQM",
  authDomain: "sample-1d2c0.firebaseapp.com",
  databaseURL: "https://sample-1d2c0-default-rtdb.firebaseio.com",
  projectId: "sample-1d2c0",
  storageBucket: "sample-1d2c0.firebasestorage.app",
  messagingSenderId: "965789327594",
  appId: "1:965789327594:web:297a6e085df9f3b481f793"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Register function
window.registerUser = function () {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const repassword = document.getElementById("repassword").value;
  const msg = document.getElementById("msg");

  if (username === "" || password === "" || repassword === "") {
    msg.style.color = "red";
    msg.innerText = "All fields are required!";
    return;
  }

  if (password !== repassword) {
    msg.style.color = "red";
    msg.innerText = "Passwords do not match!";
    return;
  }

  set(ref(database, "users/" + username), {
    username: username,
    password: password // ⚠️ Only for learning
  })
  .then(() => {
    msg.style.color = "green";
    msg.innerText = "Registration successful!";
  })
  .catch((error) => {
    msg.style.color = "red";
    msg.innerText = error.message;
  });
};
