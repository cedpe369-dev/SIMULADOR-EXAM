// Espera a que todo el contenido del DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {

    // --- CÓDIGO DE VALIDACIÓN DE FORMULARIO (Existente) ---
    
    const clubForm = document.getElementById('club-form');
    const formMessage = document.getElementById('form-message');

    if (clubForm) {
        clubForm.addEventListener('submit', (event) => {
            event.preventDefault(); 
            formMessage.textContent = '';
            formMessage.className = '';
            const nombre = document.getElementById('nombre').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const pais = document.getElementById('pais').value;
            const privacidad = document.getElementById('privacidad').checked;

            if (nombre === '' || correo === '') {
                showFormMessage('Por favor, completa tu Nombre y Correo.', 'error');
                return;
            }
            if (pais === '') {
                showFormMessage('Por favor, selecciona tu país.', 'error');
                return;
            }
            if (!privacidad) {
                showFormMessage('Debes aceptar la política de privacidad para unirte.', 'error');
                return;
            }

            console.log('Formulario válido, enviando datos...');
            showFormMessage('¡Registro exitoso! Bienvenido al Club. Revisa tu correo.', 'success');
            clubForm.reset();
        });
    }

    function showFormMessage(message, type) {
        if(formMessage) {
            formMessage.textContent = message;
            formMessage.className = type;
        }
    }

    // --- CÓDIGO DE ANIMACIÓN EN SCROLL (Intersection Observer - Existente) ---

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-on-scroll');
            }
        });
    }, {
        threshold: 0.1
    });

    const hiddenElements = document.querySelectorAll('.hidden-on-scroll');
    hiddenElements.forEach((el) => observer.observe(el));
    
    
    // --- NUEVO: Elementos para el parallax X del formulario ---
    const formSection = document.getElementById('registro');
    const formImage = document.getElementById('form-image');

    
    // --- EVENTO DE SCROLL GLOBAL ---
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        // --- CÓDIGO DE PARALLAX 'LAYERED' (Existente) ---
        // Esta función ahora solo controla la imagen del CTA final
        const parallaxLayers = document.querySelectorAll('.parallax-layer');
        parallaxLayers.forEach(layer => {
            const speed = parseFloat(layer.dataset.speed) || 0.1;
            const moveY = scrollY * speed;
            layer.style.transform = `translateY(${moveY}px)`;
        });
        

        // --- NUEVO: Lógica de movimiento X para la imagen del formulario ---
        if (formSection && formImage) {
            const rect = formSection.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            
            // Calcula el progreso del scroll DENTRO de la sección del formulario
            // 0 = la sección entra por abajo
            // 1 = la sección sale por arriba
            const totalScrollDistance = viewportHeight + rect.height;
            const currentPosition = viewportHeight - rect.top;
            let progress = currentPosition / totalScrollDistance;
            progress = Math.max(0, Math.min(1, progress)); // Limita entre 0 y 1

            // Define cuánto se moverá la imagen (ej: 80px a la derecha)
            const maxMoveX = 80;
            const moveX = progress * maxMoveX;

            // Aplica la transformación
            formImage.style.transform = `translateX(${moveX}px)`;
        }
    });
    
    
    // --- EFECTO SPOTLIGHT QUE SIGUE AL MOUSE (Existente) ---
    
    window.addEventListener('mousemove', (e) => {
        document.body.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.body.style.setProperty('--mouse-y', `${e.clientY}px`);
    });

});