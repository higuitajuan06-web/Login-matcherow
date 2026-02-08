// 1. Seleccionamos los elementos usando sus IDs
const passwordInput = document.getElementById('passwordInput');
const togglePassword = document.getElementById('togglePassword');
const eyeIcon = document.getElementById('eyeIcon');

// 2. Escuchamos el evento 'click' en el contenedor del icono
togglePassword.addEventListener('click', function () {
    
    // 3. Técnica de "Toggle": verificamos el tipo actual
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    
    // 4. Cambiamos el tipo en el input
    passwordInput.setAttribute('type', type);
    
    // 5. Cambiamos el icono (Bootstrap Icons)
    // Si el tipo es 'text' (se ve), ponemos el ojo con barra (bi-eye-slash)
    if (type === 'text') {
        eyeIcon.classList.remove('bi-eye');
        eyeIcon.classList.add('bi-eye-slash');
    } else {
        eyeIcon.classList.remove('bi-eye-slash');
        eyeIcon.classList.add('bi-eye');
    }
});

