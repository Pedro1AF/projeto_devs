
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBeKgVPL0NuMoyA4YqKzKH7KRwdMkUOFro",
    authDomain: "testeprojeto-87ce9.firebaseapp.com",
    projectId: "testeprojeto-87ce9",
    storageBucket: "testeprojeto-87ce9.firebasestorage.app",
    messagingSenderId: "52795344084",
    appId: "1:52795344084:web:443213c2389bac4a5d2741"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


let btn = document.getElementById('mudaSenha');
btn.addEventListener('click', function() {
    let input = document.querySelector('#password');
    if(input.getAttribute('type') == 'password') {
        input.setAttribute('type', 'text');
    } else {
        input.setAttribute('type', 'password');
    }
});


///subimit
const submit = document.getElementById('submit');

submit.addEventListener("click", function (event) {
    event.preventDefault()
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            alert("criando usuario...")
            window.location.href = "count_cr.html";
            // ...
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert("erro ai criar")
            // ..
        });
})
