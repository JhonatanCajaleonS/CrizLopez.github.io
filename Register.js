// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAeRdkX-sNKF8ue0ffdruxP7V2hildEy6Y",
  authDomain: "conectamudanzas.firebaseapp.com",
  projectId: "conectamudanzas",
  storageBucket: "conectamudanzas.firebasestorage.app",
  messagingSenderId: "81117153158",
  appId: "1:81117153158:web:38f1bd173946d003990e07",
  measurementId: "G-0EHT2VBCTD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const registerForm = document.getElementById('registerForm');
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que el formulario se envíe de la manera tradicional

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const documentType = document.getElementById('documentType').value;
        const documentNumber = document.getElementById('documentNumber').value;
        const phone = document.getElementById('phone').value;
        const acceptTerms = document.getElementById('acceptTerms').checked;

        // Validar que los campos no estén vacíos (puedes añadir más validaciones)
        if (!email || !password || !firstName || !lastName || !documentType || !documentNumber || !phone) {
            alert('Por favor, completa todos los campos requeridos.');
            return;
        }

        if (!acceptTerms) {
            alert('Debes aceptar los Términos y Condiciones y la Política de Privacidad para registrarte.');
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Usuario registrado
                const user = userCredential.user;
                
                // Actualizar el perfil del usuario con su nombre
                updateProfile(user, {
                    displayName: `${firstName} ${lastName}`
                }).then(() => {
                    // Perfil actualizado, ahora enviar correo de verificación
                    alert('¡Usuario registrado con éxito!');
                    sendEmailVerification(user)
                        .then(() => {
                            alert('Correo de verificación enviado. Revisa tu bandeja de entrada para activar tu cuenta. Serás redirigido al inicio de sesión.');
                            window.location.href = 'Login.html';
                        })
                        .catch((error) => {
                            console.error("Error al enviar correo de verificación:", error);
                            alert('Hubo un error al enviar el correo de verificación.');
                        });
                }).catch((error) => {
                    console.error("Error al actualizar el perfil:", error);
                    alert('Hubo un error al guardar tu nombre.');
                });
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.error("Error en el registro:", errorCode, errorMessage);

                if (errorCode === 'auth/email-already-in-use') {
                    alert('Error: El correo electrónico ya está registrado.');
                } else if (errorCode === 'auth/invalid-email') {
                    alert('Error: El formato del correo electrónico no es válido.');
                } else if (errorCode === 'auth/weak-password') {
                    alert('Error: La contraseña es muy débil. Debe tener al menos 6 caracteres.');
                } else {
                    alert(`Error en el registro: ${errorMessage}`);
                }
            });
    });
}

// Funcionalidad para mostrar/ocultar contraseña
if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function() {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            togglePassword.innerHTML = '<i class="far fa-eye-slash"></i>';
        } else {
            passwordInput.type = 'password';
            togglePassword.innerHTML = '<i class="far fa-eye"></i>';
        }
    });
}
