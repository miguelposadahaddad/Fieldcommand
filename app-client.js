document.addEventListener('DOMContentLoaded', () => {
    // Quote Approval Logic
    const quoteCards = document.querySelectorAll('.quote-card');
    
    quoteCards.forEach(card => {
        const approveBtn = card.querySelector('.btn-approve');
        const discussBtn = card.querySelector('.btn-discuss');
        const actionsContainer = card.querySelector('.quote-actions');
        
        if (approveBtn) {
            approveBtn.addEventListener('click', () => {
                // Success styling
                card.classList.remove('border-tertiary');
                card.classList.add('border-primary', 'bg-emerald-50/50');
                
                // Replace actions with success message
                actionsContainer.innerHTML = `
                    <div class="flex items-center gap-2 w-full py-2 text-primary font-bold">
                        <span class="material-symbols-outlined flex-shrink-0" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                        <span>Approved! We'll schedule this shortly.</span>
                    </div>
                `;
                
                showToast('Quote Approved Successfully');
                updateBadgeCount();
            });
        }
    });

    // Handle i18n Translate
    const dictES = {
        "Dashboard": "Panel", "Services": "Servicios", "Quotes": "Cotizaciones",
        "Billing": "Facturación", "Search service history...": "Buscar historial de servicios...",
        "Welcome back, Marcus": "Bienvenido, Marcus",
        "Your property is looking great. Here’s what’s happening next.": "Tu propiedad se ve genial. Esto es lo que sigue.",
        "Confirmed Service": "Servicio Confirmado",
        "Roof & Gutter Wash": "Lavado de Techo y Canaletas",
        "Scheduled for Thursday, Oct 24th • 8:30 AM": "Programado Jueves, 24 Oct • 8:30 AM",
        "Your Technician": "Su Técnico",
        "Manage Booking": "Gestionar Reserva",
        "Ready for a fresh look?": "¿Listo para una nueva imagen?",
        "Get an instant quote for driveway sealing, siding soft wash, or window cleaning.": "Obtenga una cotización rápida para sellado, lavado de fachadas o ventanas.",
        "Book a New Service": "Agendar un Nuevo Servicio",
        "Pending Quotes": "Cotizaciones Pendientes",
        "2 ACTION REQUIRED": "2 ACCIONES REQUERIDAS",
        "Driveway Power Wash": "Lavado a Presión de Entrada",
        "Quote #Q-88293": "Cotiz. #Q-88293",
        "Quote #Q-88301": "Cotiz. #Q-88301",
        "Approve": "Aprobar", "Discuss": "Discutir",
        "Solar Panel Cleaning": "Limpieza de Paneles Solares",
        "Service History": "Historial de Servicios",
        "View All": "Ver Todos",
        "Service Date": "Fecha de Servicio",
        "Type": "Tipo", "Status": "Estado", "Documents": "Documentos",
        "Completed": "Completado",
        "Home": "Inicio",
        "Schedule": "Horario",
        "Profile": "Perfil",
        "Full House Soft Wash": "Lavado Suave Casa Completa",
        "Patio Restoration": "Restauración de Patio",
        "1:15 PM Finish": "Terminado 1:15 PM",
        "11:00 AM Finish": "Terminado 11:00 AM"
    };
    
    let curLang = 'en';
    const langBtn = document.getElementById('lang-toggle-btn');
    const langText = document.getElementById('current-lang');

    function translateNode(node, reverse) {
        if (node.nodeType === 3) {
            let txt = node.nodeValue.trim();
            if (txt) {
                if(!node.ogText) node.ogText = txt;
                if (!reverse && dictES[node.ogText]) {
                    node.nodeValue = node.nodeValue.replace(node.ogText, dictES[node.ogText]);
                } else if (reverse && node.ogText) {
                    node.nodeValue = node.nodeValue.replace(dictES[node.ogText] || txt, node.ogText);
                }
            }
        } else if (node.nodeType === 1 && node.tagName !== 'SCRIPT' && node.tagName !== 'STYLE') {
            Array.from(node.childNodes).forEach(c => translateNode(c, reverse));
            if(node.placeholder) {
               if(!node.ogPlaceholder) node.ogPlaceholder = node.placeholder;
               if (!reverse && dictES[node.ogPlaceholder]) node.placeholder = dictES[node.ogPlaceholder];
               else if (reverse) node.placeholder = node.ogPlaceholder;
            }
        }
    }

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            curLang = curLang === 'en' ? 'es' : 'en';
            if (langText) langText.innerText = curLang.toUpperCase();
            translateNode(document.body, curLang === 'en');
        });
    }

    // Simple toast function
    function showToast(msg) {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'fixed bottom-24 right-4 z-[100] flex flex-col gap-2 pointer-events-none';
            document.body.appendChild(container);
        }
        
        const toast = document.createElement('div');
        toast.className = 'bg-inverse-surface text-inverse-on-surface px-6 py-3 rounded-lg shadow-lg font-bold text-sm transform transition-all translate-y-10 opacity-0';
        toast.innerText = msg;
        container.appendChild(toast);
        
        // animate in
        requestAnimationFrame(() => {
            setTimeout(() => {
                toast.classList.remove('translate-y-10', 'opacity-0');
            }, 10);
        });
        
        // animate out
        setTimeout(() => {
            toast.classList.add('opacity-0', 'translate-y-10');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    function updateBadgeCount() {
        const badge = document.querySelector('span.bg-tertiary.text-white.rounded-full');
        if (badge) {
            let count = parseInt(badge.innerText, 10);
            if (!isNaN(count) && count > 0) {
                badge.innerText = (count - 1) + ' ACTION REQUIRED';
                if(count - 1 === 0) badge.classList.add('hidden');
            }
        }
    }

    // Modal dummy for Manage booking
    const manageBtn = document.getElementById('manage-booking-btn');
    if (manageBtn) {
        manageBtn.addEventListener('click', () => {
            showToast('Opening Manage Booking Portal...');
        });
    }

    // Mobile Navigation Highlighting
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            navBtns.forEach(b => {
                b.classList.remove('text-emerald-900');
                b.classList.add('text-slate-400');
                const icon = b.querySelector('.material-symbols-outlined');
                if (icon) icon.style.fontVariationSettings = "'FILL' 0";
            });
            btn.classList.add('text-emerald-900');
            btn.classList.remove('text-slate-400');
            const icon = btn.querySelector('.material-symbols-outlined');
            if (icon) icon.style.fontVariationSettings = "'FILL' 1";
        });
    });
});
