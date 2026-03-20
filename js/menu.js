import { auth, db } from "./firebase-config.js";
import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const btnLogout = document.getElementById("btnLogout");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

/* menu mobile */
menuToggle.addEventListener("click", () => {
    nav.classList.toggle("show");
});

/* proteger rota + puxar dados */
onAuthStateChanged(auth, async (user) => {
    if (!user) {
        window.location.href = "index.html";
        return;
    }

    userEmail.textContent = user.email || "";

    try {
        const docRef = doc(db, "usuarios", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const dados = docSnap.data();
            userName.textContent = dados.nome || "Usuário";
        } else {
            userName.textContent = "Usuário";
        }
    } catch (error) {
        userName.textContent = "Usuário";
        console.error("Erro ao buscar dados do usuário:", error);
    }
});

/* logout */
btnLogout.addEventListener("click", async () => {
    try {
        await signOut(auth);
        window.location.href = "index.html";
    } catch (error) {
        alert("Não foi possível sair da conta.");
        console.error(error);
    }
});