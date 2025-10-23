// ===== SCRIPT.JS - FUNCIONALIDAD DEL PORTAFOLIO =====
// Este archivo contiene toda la funcionalidad JavaScript para el portafolio de Nurkia Arias

// ===== CONFIGURACIÓN INICIAL =====
// Esperar a que el DOM esté completamente cargado antes de ejecutar el código
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portafolio de Nurkia Arias cargado correctamente');
    
    // Inicializar todas las funcionalidades
    initMobileMenu();
    initSmoothScrolling();
    initContactForm();
    initScrollAnimations();
    initNavbarScroll();
});

// ===== MENÚ MÓVIL =====
// Función para manejar el menú hamburguesa en dispositivos móviles
function initMobileMenu() {
    // Obtener referencias a los elementos del menú móvil
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Verificar que los elementos existen antes de agregar eventos
    if (mobileMenu && navMenu) {
        // Evento para mostrar/ocultar el menú móvil
        mobileMenu.addEventListener('click', function() {
            // Alternar la clase 'active' en el menú móvil
            mobileMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Cambiar el texto del botón para indicar el estado
            const isActive = navMenu.classList.contains('active');
            console.log('Menú móvil:', isActive ? 'abierto' : 'cerrado');
        });
        
        // Cerrar el menú móvil cuando se hace clic en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                navMenu.classList.remove('active');
                console.log('Menú móvil cerrado al hacer clic en enlace');
            });
        });
        
        // Cerrar el menú móvil cuando se hace clic fuera de él
        document.addEventListener('click', function(event) {
            const isClickInsideMenu = navMenu.contains(event.target);
            const isClickOnToggle = mobileMenu.contains(event.target);
            
            if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                navMenu.classList.remove('active');
                console.log('Menú móvil cerrado al hacer clic fuera');
            }
        });
    }
}

// ===== DESPLAZAMIENTO SUAVE =====
// Función para manejar el desplazamiento suave entre secciones
function initSmoothScrolling() {
    // Obtener todos los enlaces de navegación
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Prevenir el comportamiento por defecto del enlace
            event.preventDefault();
            
            // Obtener el ID de la sección objetivo
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Calcular la posición de la sección objetivo
                const offsetTop = targetSection.offsetTop - 80; // 80px para compensar la navbar fija
                
                // Desplazarse suavemente a la sección
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                console.log('Desplazándose a:', targetId);
            }
        });
    });
}

// ===== FORMULARIO DE CONTACTO =====
// Función para manejar el envío del formulario de contacto
function initContactForm() {
    // Obtener referencia al formulario
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Evento para cuando se envía el formulario
        contactForm.addEventListener('submit', function(event) {
            // Prevenir el envío por defecto del formulario
            event.preventDefault();
            
            // Obtener los datos del formulario
            const formData = new FormData(contactForm);
            const formObject = {};
            
            // Convertir FormData a objeto JavaScript
            for (let [key, value] of formData.entries()) {
                formObject[key] = value;
            }
            
            // Validar que todos los campos requeridos estén llenos
            if (validateForm(formObject)) {
                // Mostrar mensaje de éxito
                showSuccessMessage();
                
                // Mostrar mensaje en consola como se requiere
                console.log('Formulario enviado correctamente');
                
                // Limpiar el formulario
                contactForm.reset();
                
                // Mostrar los datos en consola para verificación
                console.log('Datos del formulario:', formObject);
            } else {
                // Mostrar mensaje de error si la validación falla
                showErrorMessage('Por favor, completa todos los campos requeridos');
            }
        });
        
        // Validación en tiempo real de los campos
        const requiredFields = contactForm.querySelectorAll('input[required], textarea[required]');
        requiredFields.forEach(field => {
            field.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
}

// ===== VALIDACIÓN DEL FORMULARIO =====
// Función para validar que todos los campos requeridos estén completos
function validateForm(formData) {
    const requiredFields = ['name', 'email', 'message'];
    
    for (let field of requiredFields) {
        if (!formData[field] || formData[field].trim() === '') {
            return false;
        }
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        return false;
    }
    
    return true;
}

// ===== VALIDACIÓN DE CAMPOS INDIVIDUALES =====
// Función para validar un campo específico
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    
    // Remover clases de error previas
    field.classList.remove('error');
    
    // Validar campo requerido
    if (field.hasAttribute('required') && value === '') {
        field.classList.add('error');
        showFieldError(field, 'Este campo es requerido');
        return false;
    }
    
    // Validar email
    if (fieldName === 'email' && value !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            field.classList.add('error');
            showFieldError(field, 'Por favor, ingresa un email válido');
            return false;
        }
    }
    
    // Si todo está bien, remover errores
    clearFieldError(field);
    return true;
}

// ===== MENSAJES DE ÉXITO Y ERROR =====
// Función para mostrar mensaje de éxito
function showSuccessMessage() {
    // Crear elemento de mensaje de éxito
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div style="
            background: linear-gradient(45deg, #28a745, #20c997);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            margin: 1rem 0;
            text-align: center;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
            animation: fadeInUp 0.5s ease;
        ">
            ✅ ¡Mensaje enviado correctamente! Te contactaremos pronto.
        </div>
    `;
    
    // Insertar el mensaje antes del formulario
    const contactForm = document.getElementById('contactForm');
    contactForm.parentNode.insertBefore(successMessage, contactForm);
    
    // Remover el mensaje después de 5 segundos
    setTimeout(() => {
        if (successMessage.parentNode) {
            successMessage.parentNode.removeChild(successMessage);
        }
    }, 5000);
}

// Función para mostrar mensaje de error
function showErrorMessage(message) {
    // Crear elemento de mensaje de error
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.innerHTML = `
        <div style="
            background: linear-gradient(45deg, #dc3545, #fd7e14);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            margin: 1rem 0;
            text-align: center;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(220, 53, 69, 0.3);
            animation: fadeInUp 0.5s ease;
        ">
            ❌ ${message}
        </div>
    `;
    
    // Insertar el mensaje antes del formulario
    const contactForm = document.getElementById('contactForm');
    contactForm.parentNode.insertBefore(errorMessage, contactForm);
    
    // Remover el mensaje después de 5 segundos
    setTimeout(() => {
        if (errorMessage.parentNode) {
            errorMessage.parentNode.removeChild(errorMessage);
        }
    }, 5000);
}

// Función para mostrar error en un campo específico
function showFieldError(field, message) {
    // Remover error previo si existe
    clearFieldError(field);
    
    // Crear elemento de error
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.cssText = `
        color: #dc3545;
        font-size: 0.875rem;
        margin-top: 0.25rem;
        animation: fadeInUp 0.3s ease;
    `;
    
    // Insertar el error después del campo
    field.parentNode.insertBefore(errorElement, field.nextSibling);
}

// Función para limpiar errores de un campo
function clearFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// ===== ANIMACIONES AL HACER SCROLL =====
// Función para agregar animaciones cuando los elementos entran en la vista
function initScrollAnimations() {
    // Crear un observador de intersección para detectar cuando los elementos entran en la vista
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Agregar clase de animación cuando el elemento es visible
                entry.target.classList.add('fade-in');
                console.log('Animación activada para:', entry.target.className);
            }
        });
    }, {
        threshold: 0.1, // Activar cuando el 10% del elemento es visible
        rootMargin: '0px 0px -50px 0px' // Margen adicional para activar antes
    });
    
    // Observar elementos que deben animarse
    const animatedElements = document.querySelectorAll('.service-card, .skill-card, .timeline-item');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ===== NAVBAR RESPONSIVE AL SCROLL =====
// Función para cambiar el estilo de la navbar al hacer scroll
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Agregar clase cuando se hace scroll hacia abajo
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Ocultar/mostrar navbar al hacer scroll (opcional)
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scrolling hacia abajo - ocultar navbar
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling hacia arriba - mostrar navbar
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// ===== FUNCIONES UTILITARIAS =====
// Función para formatear números de teléfono (si se necesita en el futuro)
function formatPhoneNumber(phoneNumber) {
    // Remover todos los caracteres que no sean números
    const cleaned = phoneNumber.replace(/\D/g, '');
    
    // Formatear según el patrón colombiano
    if (cleaned.length === 10) {
        return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
    }
    
    return phoneNumber;
}

// Función para validar número de teléfono colombiano
function validatePhoneNumber(phoneNumber) {
    const phoneRegex = /^(\+57|57)?[1-9]\d{9}$/;
    return phoneRegex.test(phoneNumber.replace(/\D/g, ''));
}

// ===== MANEJO DE ERRORES =====
// Función para manejar errores de JavaScript de forma elegante
window.addEventListener('error', function(event) {
    console.error('Error en el portafolio:', event.error);
    
    // Mostrar mensaje de error al usuario si es crítico
    if (event.error.message.includes('critical')) {
        showErrorMessage('Ha ocurrido un error. Por favor, recarga la página.');
    }
});

// ===== FUNCIONES DE ACCESIBILIDAD =====
// Función para manejar navegación por teclado
document.addEventListener('keydown', function(event) {
    // Cerrar menú móvil con tecla Escape
    if (event.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        const navMenu = document.getElementById('nav-menu');
        
        if (mobileMenu && navMenu && navMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
            console.log('Menú móvil cerrado con tecla Escape');
        }
    }
});

// ===== INICIALIZACIÓN ADICIONAL =====
// Función que se ejecuta cuando la página está completamente cargada
window.addEventListener('load', function() {
    console.log('Página completamente cargada');
    
    // Agregar clase para indicar que la página está lista
    document.body.classList.add('loaded');
    
    // Preload de imágenes críticas
    const criticalImages = [
        'https://res.cloudinary.com/dknbzyn6d/image/upload/v1761184807/Gemini_Generated_Image_xbqzcxxbqzcxxbqz_olrenu.png'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// ===== FUNCIONES DE DESARROLLO =====
// Función para mostrar información de debug (solo en desarrollo)
function debugInfo() {
    console.log('=== INFORMACIÓN DE DEBUG ===');
    console.log('User Agent:', navigator.userAgent);
    console.log('Viewport:', window.innerWidth + 'x' + window.innerHeight);
    console.log('Scroll Position:', window.pageYOffset);
    console.log('Formulario de contacto:', document.getElementById('contactForm') ? 'Encontrado' : 'No encontrado');
    console.log('Menú móvil:', document.getElementById('mobile-menu') ? 'Encontrado' : 'No encontrado');
    console.log('===========================');
}

// Hacer disponible la función de debug globalmente para desarrollo
window.debugInfo = debugInfo;

// ===== NOTAS FINALES =====
/*
Este script incluye:

1. ✅ Manejo del menú móvil (hamburguesa)
2. ✅ Desplazamiento suave entre secciones
3. ✅ Validación completa del formulario de contacto
4. ✅ Mensaje "Formulario enviado correctamente" en consola
5. ✅ Animaciones al hacer scroll
6. ✅ Navbar responsive al scroll
7. ✅ Validación de email y campos requeridos
8. ✅ Manejo de errores
9. ✅ Funciones de accesibilidad
10. ✅ Código bien comentado para principiantes

El código está estructurado de manera modular y fácil de entender,
con comentarios detallados que explican cada función y su propósito.
*/
