// Estado de la aplicación
const state = {
    cart: [],
    chatActive: false,
    currentService: null,
    user: null
};

// Base de datos de productos
const products = [
    {
        id: 1,
        name: 'Servidor Dell PowerEdge',
        category: 'hardware',
        price: 12500,
        specs: ['Intel Xeon', '128GB RAM', '4TB SSD'],
        image: 'fas fa-server'
    },
    {
        id: 2,
        name: 'Switch Cisco Catalyst',
        category: 'redes',
        price: 850,
        specs: ['48 puertos', 'PoE', '10G uplinks'],
        image: 'fas fa-network-wired'
    },
    {
        id: 3,
        name: 'Sistema CCTV 8 Cámaras',
        category: 'seguridad',
        price: 1200,
        specs: ['4K HD', 'NVR 2TB', 'App móvil'],
        image: 'fas fa-video'
    },
    {
        id: 4,
        name: 'Licencia Windows Server',
        category: 'software',
        price: 450,
        specs: ['25 usuarios', 'Soporte 5 años'],
        image: 'fab fa-windows'
    },
    {
        id: 5,
        name: 'Cable UTP Cat6 305m',
        category: 'insumos',
        price: 180,
        specs: ['Cat6', '305 metros', 'Blindado'],
        image: 'fas fa-ethernet'
    },
    {
        id: 6,
        name: 'UPS Eaton 1500VA',
        category: 'hardware',
        price: 350,
        specs: ['1500VA', '30 minutos', 'LCD display'],
        image: 'fas fa-bolt'
    }
];

// Mensajes del chat
const chatMessages = [
    {
        type: 'bot',
        text: '¡Hola! Soy el asistente de CRACK Soluciones Informáticas. ¿En qué puedo ayudarte hoy?'
    },
    {
        type: 'bot',
        text: 'Puedo ayudarte con: • Cotizaciones • Información de servicios • Soporte técnico'
    }
];

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Preloader
    setTimeout(() => {
        document.querySelector('.preloader').classList.add('loaded');
        document.body.style.overflow = 'auto';
    }, 2000);

    // Configurar navegación
    setupNavigation();
    
    // Configurar scroll suave
    setupSmoothScroll();
    
    // Cargar productos
    loadProducts();
    
    // Configurar formulario
    setupContactForm();
    
    // Configurar filtros
    setupFilters();
    
    // Configurar estadísticas animadas
    setupStatsAnimation();
    
    // Configurar cursor personalizado
    setupCustomCursor();
    
    // Configurar partículas en hero
    createParticles();
    
    // Configurar chat
    setupChat();
    
    // Configurar WhatsApp
    setupWhatsApp();
}

// Navegación
function setupNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.innerHTML = navMenu.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : 
            '<i class="fas fa-bars"></i>';
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            // Cerrar menú móvil
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
            
            // Scroll suave
            scrollToSection(targetId);
            
            // Actualizar enlace activo
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Cambiar navbar en scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'var(--shadow)';
        }
    });
}

// Scroll suave
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            scrollToSection(targetId);
        });
    });
}

function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        window.scrollTo({
            top: section.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// Cargar productos
function loadProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        grid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.setAttribute('data-category', product.category);
    
    div.innerHTML = `
        <div class="product-image">
            <i class="${product.image}"></i>
            <div class="product-tag">Nuevo</div>
        </div>
        <div class="product-content">
            <div class="product-category">${product.category.toUpperCase()}</div>
            <h3 class="product-title">${product.name}</h3>
            <ul class="product-specs">
                ${product.specs.map(spec => `<li>${spec}</li>`).join('')}
            </ul>
            <div class="product-footer">
                <div class="product-price">$${product.price.toLocaleString()}</div>
                <div class="product-actions">
                    <button class="product-btn" onclick="addToCart(${product.id})" title="Añadir al carrito">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                    <button class="product-btn" onclick="cotizarProducto(${product.id})" title="Cotizar">
                        <i class="fas fa-dollar-sign"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return div;
}

// Filtros de productos
function setupFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const searchInput = document.getElementById('searchProduct');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Actualizar pestañas activas
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrar productos
            filterProducts(filter);
        });
    });
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            searchProducts(this.value);
        });
    }
}

function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        if (category === 'all' || product.getAttribute('data-category') === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

function searchProducts(query) {
    const products = document.querySelectorAll('.product-card');
    const searchTerm = query.toLowerCase();
    
    products.forEach(product => {
        const title = product.querySelector('.product-title').textContent.toLowerCase();
        const category = product.querySelector('.product-category').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || category.includes(searchTerm)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Estadísticas animadas
function setupStatsAnimation() {
    const stats = document.querySelectorAll('.stat-number[data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stat = entry.target;
                const target = parseInt(stat.getAttribute('data-count'));
                animateCounter(stat, target);
                observer.unobserve(stat);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => observer.observe(stat));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 20);
}

// Cursor personalizado
function setupCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const trail = document.querySelector('.cursor-trail');
    
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                trail.style.left = e.clientX + 'px';
                trail.style.top = e.clientY + 'px';
            }, 100);
        });
        
        document.querySelectorAll('button, a, .service-card, .product-card').forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.style.width = '40px';
                cursor.style.height = '40px';
                cursor.style.borderColor = 'var(--primary)';
            });
            
            element.addEventListener('mouseleave', () => {
                cursor.style.width = '20px';
                cursor.style.height = '20px';
                cursor.style.borderColor = 'var(--primary)';
            });
        });
    } else {
        cursor.style.display = 'none';
        trail.style.display = 'none';
    }
}

// Partículas en hero
function createParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(${Math.random() * 100 + 155}, ${Math.random() * 100 + 155}, 255, ${Math.random() * 0.5 + 0.2})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 10}s infinite ease-in-out`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(particle);
    }
}

// Chat
function setupChat() {
    const chatBody = document.getElementById('chatBody');
    if (!chatBody) return;
    
    // Cargar mensajes iniciales
    chatMessages.forEach(msg => {
        addChatMessage(msg.type, msg.text);
    });
}

function toggleChat() {
    const chat = document.getElementById('contactChat');
    chat.classList.toggle('active');
    state.chatActive = !state.chatActive;
}

function addChatMessage(type, text) {
    const chatBody = document.getElementById('chatBody');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}`;
    messageDiv.textContent = text;
    chatBody.appendChild(messageDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (message) {
        // Mensaje del usuario
        addChatMessage('user', message);
        input.value = '';
        
        // Respuesta automática después de 1 segundo
        setTimeout(() => {
            let response = '';
            
            if (message.toLowerCase().includes('precio') || message.toLowerCase().includes('costo')) {
                response = 'Para obtener una cotización personalizada, por favor visita nuestra sección de servicios o contáctanos directamente por WhatsApp.';
            } else if (message.toLowerCase().includes('horario')) {
                response = 'Nuestro horario de atención es de lunes a viernes de 8am a 6pm, y sábados de 9am a 1pm. ¡Estamos para ayudarte!';
            } else if (message.toLowerCase().includes('servicio')) {
                response = 'Ofrecemos: Soporte técnico, recuperación de datos, cámaras de seguridad, ciberseguridad, software contable y contenido multimedia. ¿Te interesa alguno en particular?';
            } else {
                response = 'Gracias por tu mensaje. Un asesor se pondrá en contacto contigo pronto. Mientras tanto, puedes explorar nuestros servicios en esta misma página.';
            }
            
            addChatMessage('bot', response);
        }, 1000);
    }
}

// WhatsApp
function setupWhatsApp() {
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    const whatsappFloat = document.querySelector('.whatsapp-float');
    
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', openWhatsApp);
    }
    
    if (whatsappFloat) {
        whatsappFloat.addEventListener('click', openWhatsApp);
    }
}

function openWhatsApp() {
    const phone = '51987654321'; // Reemplaza con tu número
    const message = encodeURIComponent('Hola, me interesa conocer más sobre los servicios de CRACK Soluciones Informáticas.');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}

// Formulario de contacto
function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar campos
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const telefono = document.getElementById('telefono').value;
        const servicio = document.getElementById('servicio').value;
        const mensaje = document.getElementById('mensaje').value;
        
        if (!nombre || !email || !telefono || !servicio || !mensaje) {
            showNotification('Por favor, completa todos los campos obligatorios.', 'error');
            return;
        }
        
        // Simular envío
        showNotification('¡Solicitud enviada con éxito! Te contactaremos pronto.', 'success');
        
        // Aquí normalmente enviarías los datos al servidor
        console.log('Formulario enviado:', {
            nombre,
            email,
            telefono,
            servicio,
            mensaje
        });
        
        // Limpiar formulario
        form.reset();
        
        // Cerrar chat si está abierto
        if (state.chatActive) {
            toggleChat();
        }
    });
}

// Funciones de servicios
function cotizarServicio(serviceId) {
    const services = [
        'Soporte a Empresas',
        'Recuperación de Información',
        'Sistemas de Seguridad',
        'Repotenciación de Equipos'
    ];
    
    const serviceName = services[serviceId - 1] || 'Servicio Personalizado';
    showNotification(`¡Solicitud de cotización para ${serviceName} enviada!`, 'success');
    
    // Redirigir a WhatsApp con mensaje predefinido
    const message = encodeURIComponent(`Me interesa cotizar el servicio: ${serviceName}`);
    window.open(`https://wa.me/51987654321?text=${message}`, '_blank');
}

function mostrarDetalles(serviceId) {
    const services = {
        1: {
            title: 'Soporte a Empresas',
            content: 'Ofrecemos soporte técnico integral para empresas, incluyendo mantenimiento preventivo, reparación de equipos, instalación de software y optimización de sistemas.'
        },
        2: {
            title: 'Recuperación de Información',
            content: 'Especialistas en recuperación de datos de discos duros, USB, memorias SD y servidores RAID. Utilizamos tecnología avanzada para recuperar información crítica.'
        },
        3: {
            title: 'Sistemas de Seguridad',
            content: 'Instalación profesional de cámaras de seguridad CCTV, alarmas inteligentes y sistemas de monitoreo remoto. Protege tu empresa con tecnología de punta.'
        },
        4: {
            title: 'Repotenciación de Equipos',
            content: 'Actualizamos tus equipos tecnológicos para mejorar su rendimiento y extender su vida útil. Incluye upgrades de hardware y optimización de sistemas.'
        }
    };
    
    const service = services[serviceId];
    if (service) {
        openModal(service.title, service.content);
    }
}

function cotizarProducto(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const message = encodeURIComponent(`Me interesa cotizar el producto: ${product.name}`);
        window.open(`https://wa.me/51987654321?text=${message}`, '_blank');
    }
}

function solicitarAuditoria() {
    showNotification('¡Solicitud de auditoría de ciberseguridad enviada! Un especialista se contactará contigo en menos de 24 horas.', 'success');
    
    const message = encodeURIComponent('Solicito una auditoría gratuita de ciberseguridad para mi empresa.');
    window.open(`https://wa.me/51987654321?text=${message}`, '_blank');
}

function demoSoftware() {
    showNotification('¡Demo de software contable solicitada! Te enviaremos el acceso por correo electrónico.', 'success');
    
    const message = encodeURIComponent('Me interesa la demo gratuita del software contable y POS.');
    window.open(`https://wa.me/51987654321?text=${message}`, '_blank');
}

// Modal
function openModal(title, content) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = `<p>${content}</p>`;
    document.getElementById('serviceModal').classList.add('active');
}

function closeModal() {
    document.getElementById('serviceModal').classList.remove('active');
}

function cotizarDesdeModal() {
    const title = document.getElementById('modalTitle').textContent;
    const message = encodeURIComponent(`Me interesa cotizar el servicio: ${title}`);
    window.open(`https://wa.me/51987654321?text=${message}`, '_blank');
    closeModal();
}

// Carrito (simplificado)
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        state.cart.push(product);
        showNotification(`${product.name} añadido al carrito`, 'success');
        updateCartCount();
    }
}

function updateCartCount() {
    const count = state.cart.length;
    // Aquí actualizarías el contador del carrito si tuvieras uno visible
}

// Notificaciones
function showNotification(message, type = 'success') {
    // Crear notificación
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Estilos básicos para la notificación
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.background = type === 'success' ? 'var(--success)' : 'var(--danger)';
    notification.style.color = 'white';
    notification.style.padding = '1rem 1.5rem';
    notification.style.borderRadius = 'var(--radius)';
    notification.style.boxShadow = 'var(--shadow)';
    notification.style.display = 'flex';
    notification.style.alignItems = 'center';
    notification.style.gap = '10px';
    notification.style.zIndex = '9999';
    notification.style.transform = 'translateX(150%)';
    notification.style.transition = 'transform 0.3s ease';
    
    document.body.appendChild(notification);
    
    // Mostrar
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Event listeners adicionales
document.addEventListener('click', function(e) {
    // Cerrar modal al hacer clic fuera
    const modal = document.getElementById('serviceModal');
    if (e.target === modal) {
        closeModal();
    }
    
    // Cerrar menú al hacer clic en enlace
    if (window.innerWidth <= 768 && e.target.closest('.nav-link')) {
        document.querySelector('.nav-menu').classList.remove('active');
        document.querySelector('.menu-toggle').innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// Ver más servicios
document.getElementById('verMasServicios')?.addEventListener('click', function() {
    const serviciosOcultos = [
        {
            name: 'Formateo de Equipos',
            desc: 'Formateo profesional con software actualizado y optimizado para tu empresa.',
            icon: 'fas fa-sync-alt'
        },
        {
            name: 'Mantenimiento Preventivo',
            desc: 'Programa de mantenimiento regular para prevenir fallas y optimizar rendimiento.',
            icon: 'fas fa-tools'
        },
        {
            name: 'Creación de Contenido',
            desc: 'Contenido audiovisual profesional para redes sociales, páginas web y apps.',
            icon: 'fas fa-photo-video'
        }
    ];
    
    // Crear nuevos cards de servicio
    const servicesGrid = document.querySelector('.services-grid');
    serviciosOcultos.forEach(servicio => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.innerHTML = `
            <div class="service-image">
                <img src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="${servicio.name}">
                <div class="service-overlay"></div>
                <div class="service-icon">
                    <i class="${servicio.icon}"></i>
                </div>
            </div>
            <div class="service-content">
                <h3>${servicio.name}</h3>
                <p>${servicio.desc}</p>
                <div class="service-actions">
                    <button class="service-btn" onclick="cotizarServicio(5)">
                        <i class="fas fa-dollar-sign"></i>
                        COTIZAR
                    </button>
                </div>
            </div>
        `;
        servicesGrid.appendChild(serviceCard);
    });
    
    // Ocultar botón
    this.style.display = 'none';
    
    showNotification('¡Más servicios cargados! Explora nuestras soluciones completas.', 'success');
});

// Inicializar cuando se carga la página
window.addEventListener('load', function() {
    // Asegurar que el preloader se elimine
    setTimeout(() => {
        const preloader = document.querySelector('.preloader');
        if (preloader && !preloader.classList.contains('loaded')) {
            preloader.classList.add('loaded');
        }
    }, 3000);
});