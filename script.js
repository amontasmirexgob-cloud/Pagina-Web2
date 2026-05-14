document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '80px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'white';
            navLinks.style.padding = '2rem';
            navLinks.style.textAlign = 'center';
            navLinks.style.boxShadow = '0 10px 10px rgba(0,0,0,0.1)';
        } else {
            navLinks.style.display = '';
        }
    });

    // Chatbot Functionality
    const chatToggle = document.getElementById('chat-toggle');
    const chatClose = document.getElementById('chat-close');
    const chatWindow = document.getElementById('chat-window');
    const chatBody = document.getElementById('chat-body');
    const chatNotification = document.getElementById('chat-notification');
    let inactivityTimer;
    const INACTIVITY_LIMIT = 60000; // 1 minute in milliseconds

    // Reset Inactivity Timer
    function resetInactivityTimer() {
        clearTimeout(inactivityTimer);
        if (chatWindow.classList.contains('active')) {
            inactivityTimer = setTimeout(() => {
                closeChatAutomatically();
            }, INACTIVITY_LIMIT);
        }
    }

    function closeChatAutomatically() {
        chatWindow.classList.remove('active');
        chatNotification.style.display = 'block';
        setTimeout(() => {
            chatNotification.style.display = 'none';
        }, 5000);
        
        // Reset chat content to initial state
        chatBody.innerHTML = `
            <div class="message bot">
                ¡Hola! Soy tu asistente de <strong>Otoaudire Centro Audiológico</strong>. He reiniciado el chat por inactividad. ¿En qué puedo ayudarte hoy?
            </div>
        `;
    }

    chatToggle.addEventListener('click', () => {
        chatWindow.classList.add('active');
        document.querySelector('.chat-badge').style.display = 'none';
        resetInactivityTimer();
    });

    chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('active');
        clearTimeout(inactivityTimer);
    });

    // Handle Chat Options Click (Delegation)
    chatWindow.addEventListener('click', (e) => {
        if (e.target.classList.contains('chat-opt')) {
            const userMsg = e.target.getAttribute('data-msg') || e.target.innerText;
            addMessage(userMsg, 'user');
            resetInactivityTimer();
            
            setTimeout(() => {
                handleBotResponse(userMsg);
            }, 800);
        }
    });

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender);
        msgDiv.innerText = text;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function addBotOptions(options) {
        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'chat-options';
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'chat-opt';
            btn.innerText = opt.text;
            if (opt.msg) btn.setAttribute('data-msg', opt.msg);
            if (opt.action) btn.onclick = opt.action;
            optionsDiv.appendChild(btn);
        });
        chatBody.appendChild(optionsDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function handleBotResponse(msg) {
        msg = msg.toLowerCase();
        
        if (msg.includes('agendar')) {
            addMessage("¡Excelente elección! La salud auditiva es prioridad. ¿Para qué sucursal deseas agendar?", 'bot');
            addBotOptions([
                { text: "📍 Ensanche Ozama", action: () => window.open('https://wa.me/18099397759?text=Hola,%20quisiera%20agendar%20en%20Ozama', '_blank') },
                { text: "📍 Villa Mella", action: () => window.open('https://wa.me/18099397759?text=Hola,%20quisiera%20agendar%20en%20Villa%20Mella', '_blank') }
            ]);
            finalizeFlow();
        } 
        else if (msg.includes('servicios')) {
            addMessage("Contamos con estudios avanzados. ¿De cuál te gustaría saber más?", 'bot');
            addBotOptions([
                { text: "👂 Audiometría", msg: "Info Audiometría" },
                { text: "📊 Timpanometría", msg: "Info Timpanometría" },
                { text: "💻 Audífonos Digitales", msg: "Info Audífonos" }
            ]);
        }
        else if (msg.includes('info audiometría')) {
            addMessage("La audiometría es fundamental para medir qué tan bien escuchas. Dura unos 20 min y es indolora. ¿Te gustaría agendar una?", 'bot');
            addBotOptions([
                { text: "📅 Sí, agendar", msg: "Quisiera agendar una cita" },
                { text: "❓ Ver otros servicios", msg: "Ver servicios disponibles" }
            ]);
        }
        else if (msg.includes('info audífonos')) {
            addMessage("Nuestros audífonos Widex cuentan con tecnología PureSound para un sonido 100% natural y sin ecos. ¿Te gustaría saber más sobre la inteligencia artificial que utilizan?", 'bot');
            addBotOptions([
                { text: "🤖 Ver sobre IA", msg: "Contame sobre la IA de Widex" },
                { text: "📅 Agendar prueba", msg: "Quisiera agendar una cita" }
            ]);
        }
        else if (msg.includes('ia de widex')) {
            addMessage("El sistema SoundSense Learn de Widex usa aprendizaje automático para ajustar el sonido según tu ambiente en segundos. ¡Es como tener un audiólogo en tu bolsillo!", 'bot');
            finalizeFlow();
        }
        else if (msg.includes('quiénes somos') || msg.includes('somos')) {
            addMessage("Somos un centro con más de 10 años devolviendo el placer de escuchar. Nuestro equipo está liderado por especialistas certificados. ¿Deseas ver nuestras ubicaciones?", 'bot');
            addBotOptions([
                { text: "📍 Ver Ubicaciones", msg: "Ver ubicaciones" },
                { text: "🔙 Volver al inicio", msg: "Hola" }
            ]);
        }
        else if (msg.includes('ubicaciones')) {
            addMessage("Estamos en Ensanche Ozama (Plaza Copeja) y Villa Mella (Clínica Dr. Ureña). ¿Necesitas el link de Google Maps?", 'bot');
            addBotOptions([
                { text: "🗺️ Sí, Maps Ozama", action: () => window.open('https://maps.google.com/?q=Plaza+Copeja+Ensanche+Ozama', '_blank') },
                { text: "🗺️ Sí, Maps Villa Mella", action: () => window.open('https://maps.google.com/?q=Clinica+Dr.Ureña+Arias+Villa+Mella', '_blank') }
            ]);
            finalizeFlow();
        }
        else if (msg.includes('hablar') || msg.includes('representante')) {
            addMessage("¡Claro! Te estoy conectando con uno de nuestros especialistas por WhatsApp...", 'bot');
            setTimeout(() => {
                window.open('https://wa.me/18099397759?text=Hola,%20necesito%20asistencia%20personalizada', '_blank');
            }, 1500);
        }
        else {
            addMessage("No estoy seguro de entender, pero puedo ayudarte con esto:", 'bot');
            addBotOptions([
                { text: "📅 Agendar Cita", msg: "Quisiera agendar una cita" },
                { text: "🏥 Nuestros Servicios", msg: "Ver servicios disponibles" },
                { text: "👥 ¿Quiénes Somos?", msg: "Quiénes Somos" }
            ]);
        }
    }

    function finalizeFlow() {
        setTimeout(() => {
            addMessage("¿Puedo ayudarte con algo más antes de cerrar el chat?", 'bot');
            addBotOptions([
                { text: "✅ No, gracias", action: () => {
                    addMessage("¡Gracias por contactarnos! Esperamos verte pronto.", 'bot');
                    setTimeout(() => chatWindow.classList.remove('active'), 2000);
                }},
                { text: "🔄 Sí, otra duda", msg: "Hola" }
            ]);
        }, 1500);
    }

    // Monitor clicks to reset timer
    window.addEventListener('click', resetInactivityTimer);
    window.addEventListener('keypress', resetInactivityTimer);
});
