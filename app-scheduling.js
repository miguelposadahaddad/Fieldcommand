document.addEventListener('DOMContentLoaded', () => {
    // Handle Mobile Menu
    const sidebar = document.querySelector('aside');
    const headerLeft = document.querySelector('header .flex.items-center.gap-4.flex-1');
    if (headerLeft && sidebar) {
        const menuBtn = document.createElement('button');
        menuBtn.className = 'md:hidden p-2 -ml-2 mr-2 rounded-lg hover:bg-emerald-100/50 text-emerald-900 transition-colors material-symbols-outlined shrink-0';
        menuBtn.innerText = 'menu';
        headerLeft.prepend(menuBtn);

        menuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('hidden');
            if (!sidebar.classList.contains('hidden')) {
                sidebar.classList.add('fixed', 'z-[100]', 'shadow-2xl', 'w-[80%]', 'max-w-[300px]');
                sidebar.classList.remove('w-64');
            } else {
                sidebar.classList.add('w-64');
            }
        });

        document.addEventListener('click', (e) => {
            if(!sidebar.classList.contains('hidden') && sidebar.classList.contains('fixed') && !sidebar.contains(e.target) && e.target !== menuBtn) {
                sidebar.classList.add('hidden');
            }
        });
    }

    // Handle i18n Translate
    const dictES = {
        "Dashboard": "Panel", "Jobs": "Trabajos", "Customers": "Clientes",
        "Inventory": "Inventario", "Reports": "Reportes", "Support": "Soporte", "Logout": "Salir",
        "New Quote": "Nueva Cotización", "Book Job": "Agendar Trabajo",
        "Weekly Grid": "Vista Semanal", "Route Map": "Mapa de Rutas",
        "View Context": "Ver Contexto", "Technicians": "Técnicos",
        "Fleet Status": "Estado de Flota", "8 of 10 trucks active": "8 de 10 camiones activos",
        "Week of Oct 14 - 20, 2024": "Semana del 14 al 20 Oct, 2024",
        "142 total service hours scheduled": "142 horas totales programadas",
        "Today": "Hoy", "Backlog": "Pendientes", "Unassigned Jobs": "Trabajos sin Asignar",
        "12": "12",
        "Search jobs, customers, or technicians...": "Buscar trabajos, clientes, o técnicos...",
        "Estate Mowing": "Corte de Césped de Finca", "Gutter Cleaning": "Limpieza de Canaletas",
        "Retaining Wall Repair": "Reparación de Muro de Contención", "Lawn Care": "Cuidado de Césped",
        "Tree Mulching Service": "Servicio de Triturado de Árboles", "Weekly Edging & Trim": "Bordeado Semanal y Recorte",
        "Mon": "Lun", "Tue": "Mar", "Wed": "Mie", "Thu": "Jue", "Fri": "Vie",
        "Scheduled": "Programado"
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

    // 1. Setup Draggable elements
    const unassignedJobs = document.querySelectorAll('.unassigned-job');
    unassignedJobs.forEach(job => {
        job.setAttribute('draggable', 'true');
        job.addEventListener('dragstart', (e) => {
            job.classList.add('opacity-50');
            const title = job.querySelector('.job-title').innerText;
            // store data to transfer
            e.dataTransfer.setData('text/plain', title);
            e.dataTransfer.effectAllowed = 'move';
            setTimeout(() => job.classList.add('hidden'), 0);
        });

        job.addEventListener('dragend', (e) => {
            job.classList.remove('opacity-50', 'hidden');
        });
    });

    // 2. Setup Dropzones (Calendar columns)
    const columns = document.querySelectorAll('.dropzone');
    columns.forEach(col => {
        col.addEventListener('dragover', (e) => {
            e.preventDefault();
            col.classList.add('bg-primary-fixed/20');
        });
        col.addEventListener('dragleave', (e) => {
            col.classList.remove('bg-primary-fixed/20');
        });
        col.addEventListener('drop', (e) => {
            e.preventDefault();
            col.classList.remove('bg-primary-fixed/20');
            const title = e.dataTransfer.getData('text/plain');
            if(title) {
                // Calculate roughly where it was dropped relative to time slots
                const rect = col.getBoundingClientRect();
                const y = e.clientY - rect.top;
                
                const newBlock = document.createElement('div');
                newBlock.className = 'absolute left-2 right-2 h-24 bg-tertiary-container text-on-tertiary-container p-3 rounded-xl shadow-sm border-l-4 border-tertiary-fixed cursor-move hover:scale-[1.02] transition-all';
                newBlock.style.top = Math.max(0, y - 20) + 'px';
                newBlock.innerHTML = `
                    <p class="text-[10px] font-bold opacity-80 uppercase">Scheduled</p>
                    <h4 class="font-bold text-sm leading-tight mt-1">${title}</h4>
                `;
                col.appendChild(newBlock);

                // Optionally remove from unassigned
                const originalJob = Array.from(document.querySelectorAll('.unassigned-job')).find(j => j.querySelector('.job-title') && j.querySelector('.job-title').innerText === title);
                if (originalJob) originalJob.remove();
                
                // Update badge count
                const badge = document.querySelector('aside .bg-tertiary-fixed.rounded-full');
                if (badge) {
                     let count = parseInt(badge.innerText, 10);
                     if (!isNaN(count) && count > 0) badge.innerText = count - 1;
                }
            }
        });
    });
});
