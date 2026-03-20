import { auth, db } from "./firebase-config.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";

import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

/* =========================
   TROCA LOGIN / CADASTRO
========================= */
const formsWrapper = document.getElementById("formsWrapper");
const irCadastro = document.getElementById("irCadastro");
const irLogin = document.getElementById("irLogin");

irCadastro.addEventListener("click", () => {
    formsWrapper.classList.add("show-cadastro");
});

irLogin.addEventListener("click", () => {
    formsWrapper.classList.remove("show-cadastro");
});

/* =========================
   MOSTRAR / ESCONDER SENHA
========================= */
const botoesSenha = document.querySelectorAll(".toggle-senha");

botoesSenha.forEach((botao) => {
    botao.addEventListener("click", () => {
        const targetId = botao.getAttribute("data-target");
        const input = document.getElementById(targetId);
        const icon = botao.querySelector("i");

        if (input.type === "password") {
            input.type = "text";
            icon.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            input.type = "password";
            icon.classList.replace("fa-eye-slash", "fa-eye");
        }
    });
});

/* =========================
   MÁSCARA CPF
========================= */
const cadCpf = document.getElementById("cadCpf");

cadCpf.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "");

    value = value.slice(0, 11);

    value = value.replace(/^(\d{3})(\d)/, "$1.$2");
    value = value.replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3");
    value = value.replace(/\.(\d{3})(\d)/, ".$1-$2");

    e.target.value = value;
});

/* =========================
   LOGIN
========================= */
const formLogin = document.getElementById("formLogin");
const mensagemLogin = document.getElementById("mensagemLogin");
const btnLogin = document.getElementById("btnLogin");

formLogin.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const senha = document.getElementById("loginSenha").value.trim();

    mensagemLogin.style.color = "#e74c3c";
    mensagemLogin.textContent = "";

    if (!email || !senha) {
        mensagemLogin.textContent = "Preencha todos os campos.";
        return;
    }

    try {
        btnLogin.disabled = true;
        btnLogin.textContent = "Entrando...";

        await signInWithEmailAndPassword(auth, email, senha);

        mensagemLogin.style.color = "#1abc9c";
        mensagemLogin.textContent = "Login realizado com sucesso!";

        setTimeout(() => {
            window.location.href = "menu.html";
        }, 1000);

    } catch (error) {
        mensagemLogin.textContent = "Erro: " + traduzErro(error.code);
    } finally {
        btnLogin.disabled = false;
        btnLogin.textContent = "Entrar";
    }
});

/* =========================
   CADASTRO
========================= */
const formCadastro = document.getElementById("formCadastro");
const mensagemCadastro = document.getElementById("mensagemCadastro");
const btnCadastro = document.getElementById("btnCadastro");

formCadastro.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("cadNome").value.trim();
    const cpf = document.getElementById("cadCpf").value.trim();
    const email = document.getElementById("cadEmail").value.trim();
    const senha = document.getElementById("cadSenha").value.trim();
    const confirmar = document.getElementById("cadConfirmarSenha").value.trim();

    mensagemCadastro.style.color = "#e74c3c";
    mensagemCadastro.textContent = "";

    if (!nome || !cpf || !email || !senha || !confirmar) {
        mensagemCadastro.textContent = "Preencha todos os campos.";
        return;
    }

    if (cpf.length < 14) {
        mensagemCadastro.textContent = "CPF inválido.";
        return;
    }

    if (senha !== confirmar) {
        mensagemCadastro.textContent = "As senhas não coincidem.";
        return;
    }

    try {
        btnCadastro.disabled = true;
        btnCadastro.textContent = "Criando conta...";

        const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
        const user = userCredential.user;

        /* salvar no Firestore */
        await setDoc(doc(db, "usuarios", user.uid), {
            nome: nome,
            cpf: cpf,
            email: email,
            criadoEm: new Date()
        });

        mensagemCadastro.style.color = "#1abc9c";
        mensagemCadastro.textContent = "Conta criada com sucesso!";

        setTimeout(() => {
            window.location.href = "menu.html";
        }, 1000);

    } catch (error) {
        mensagemCadastro.textContent = "Erro: " + traduzErro(error.code);
    } finally {
        btnCadastro.disabled = false;
        btnCadastro.textContent = "Criar conta";
    }
});

/* =========================
   TRADUZIR ERROS FIREBASE
========================= */
function traduzErro(code) {
    switch (code) {
        case "auth/email-already-in-use":
            return "E-mail já está em uso.";
        case "auth/invalid-email":
            return "E-mail inválido.";
        case "auth/weak-password":
            return "Senha muito fraca.";
        case "auth/user-not-found":
            return "Usuário não encontrado.";
        case "auth/wrong-password":
            return "Senha incorreta.";
        default:
            return "Erro inesperado.";
    }
}