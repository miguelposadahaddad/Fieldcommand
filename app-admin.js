document.addEventListener('DOMContentLoaded', () => {
    // Mobile Sidebar Toggle
    const sidebar = document.querySelector('aside');
    const headerLeft = document.querySelector('header .flex.items-center.gap-4.flex-1');
    
    // Create menu button
    const menuBtn = document.createElement('button');
    menuBtn.className = 'md:hidden p-2 -ml-2 mr-2 rounded-lg hover:bg-emerald-100 transition-colors material-symbols-outlined text-emerald-900';
    menuBtn.innerText = 'menu';
    headerLeft.prepend(menuBtn);

    menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('hidden');
        if (!sidebar.classList.contains('hidden')) {
            sidebar.classList.add('absolute', 'z-50', 'shadow-2xl', 'w-[80%]', 'max-w-[300px]');
            sidebar.classList.remove('w-64');
        } else {
            sidebar.classList.add('w-64');
        }
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if(!sidebar.classList.contains('hidden') && sidebar.classList.contains('absolute') && !sidebar.contains(e.target) && e.target !== menuBtn) {
            sidebar.classList.add('hidden');
        }
    });

    // Modal logic
    const modalHTML = `
    <div id="action-modal" class="hidden fixed inset-0 z-[100] bg-on-background/50 backdrop-blur-sm flex items-center justify-center p-4 opacity-0 transition-opacity duration-300">
      <div class="bg-surface-container-lowest w-full max-w-lg rounded-2xl p-6 shadow-2xl transform scale-95 transition-transform duration-300">
          <div class="flex justify-between items-center mb-6">
              <h3 id="modal-title" class="text-2xl font-black text-primary">New Action</h3>
              <button id="close-modal" class="p-2 hover:bg-surface-container-high rounded-full transition-colors"><span class="material-symbols-outlined">close</span></button>
          </div>
          <form class="space-y-4" onsubmit="event.preventDefault(); document.getElementById('close-modal').click();">
              <div>
                  <label class="text-xs font-bold text-on-surface-variant">Details</label>
                  <input type="text" required class="w-full mt-1 px-4 py-3 bg-surface-container border border-surface-container-highest rounded-xl focus:ring-2 focus:ring-primary focus:outline-none" placeholder="Enter details...">
              </div>
              <button type="submit" class="w-full py-4 bg-primary text-on-primary rounded-xl font-bold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">Confirm</button>
          </form>
      </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('action-modal');
    const modalTitle = document.getElementById('modal-title');
    const closeModal = document.getElementById('close-modal');

    const openModal = (title) => {
        modalTitle.innerText = title;
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            modal.firstElementChild.classList.remove('scale-95');
        }, 10);
    };

    closeModal.addEventListener('click', () => {
        modal.classList.add('opacity-0');
        modal.firstElementChild.classList.add('scale-95');
        setTimeout(() => modal.classList.add('hidden'), 300);
    });

    // Attach to buttons
    const buttons = Array.from(document.querySelectorAll('button'));
    const newQuoteBtns = buttons.filter(b => b.innerText.includes('New Quote') || b.innerText.includes('Nueva Cotización'));
    const bookJobBtns = buttons.filter(b => b.innerText.includes('Book Job') || b.innerText.includes('Agendar Trabajo'));

    newQuoteBtns.forEach(b => b.addEventListener('click', () => openModal('Create New Quote')));
    bookJobBtns.forEach(b => b.addEventListener('click', () => openModal('Book New Job')));

    // Handle i18n Translate
    const dictES = {
        "Dashboard": "Panel", "Jobs": "Trabajos", "Customers": "Clientes",
        "Technicians": "Técnicos", "Inventory": "Inventario", "Reports": "Reportes",
        "New Quote": "Nueva Cotización", "Support": "Soporte", "Logout": "Salir",
        "Command Center": "Centro de Control", "Total Revenue": "Ingresos Totales",
        "Active Jobs": "Trabajos Activos", "Pending Quotes": "Cotizaciones Pendientes", 
        "Avg Rating": "Calificación Media", "Monthly Performance": "Rendim. Mensual",
        "Today's Priority": "Prioridad de Hoy", "Team Deployment": "Equipo",
        "Book Job": "Agendar Trabajo", "Download Report": "Descargar Reporte",
        "Overview for Tuesday, October 24th": "Resumen para Martes, Octubre 24",
        "8 completion expected today": "8 completados esperados hoy",
        "3 expiring soon": "3 expirando pronto",
        "Based on 1.2k reviews": "Basado en 1.2k reseñas",
        "Search jobs, customers, or techs...": "Buscar trabajos, clientes, o técnicos...",
        "Head of Operations": "Jefe de Operaciones",
        "Available": "Disponible",
        "On-Site": "En Sitio",
        "Senior Specialist": "Especialista Senior",
        "Lawn Care Lead": "Líder de Cuidado de Césped",
        "Hardscape Expert": "Experto en Hardscape",
        "Irrigation Tech": "Técnico de Riego",
        "AVAILABLE": "DISPONIBLE",
        "At Job #829": "En Trabajo #829",
        "At Job #910": "En Trabajo #910",
        "12 Active Crew Members": "12 Miembros Activos",
        "System Latency 42ms": "Latencia del Sist. 42ms",
        "Precision Landscaping": "Paisajismo de Precisión",
        "View Full Schedule": "Ver Calendario Completo"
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
            langText.innerText = curLang.toUpperCase();
            translateNode(document.body, curLang === 'en');
        });
    }
});
