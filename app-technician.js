document.addEventListener('DOMContentLoaded', () => {
    // Setup Checklists
    const checklists = document.getElementById('checklist');
    if (checklists) {
        const checkboxes = checklists.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(box => {
            box.addEventListener('change', (e) => {
                 const label = e.target.closest('label');
                 const textBlock = label.querySelector('.flex-1');
                 const existingIcon = label.querySelector('.material-symbols-outlined.text-on-primary-container');
                 
                 if(e.target.checked) {
                     textBlock.classList.add('line-through', 'opacity-50');
                     if(!existingIcon) {
                         const checkIcon = document.createElement('span');
                         checkIcon.className = 'material-symbols-outlined text-on-primary-container';
                         checkIcon.style.fontVariationSettings = "'FILL' 1";
                         checkIcon.innerText = 'check_circle';
                         label.appendChild(checkIcon);
                     }
                 } else {
                     textBlock.classList.remove('line-through', 'opacity-50');
                     if(existingIcon) {
                         existingIcon.remove();
                     }
                 }
            });
        });
    }

    // Setup Material Logging +/-
    const mathControls = Array.from(document.querySelectorAll('button')).filter(btn => btn.innerText === '-' || btn.innerText === '+');
    if (mathControls.length >= 2) {
        const minusBtn = mathControls[0];
        const plusBtn = mathControls[1];
        const metricDisplay = minusBtn.nextElementSibling;
        
        plusBtn.addEventListener('click', () => {
            let count = parseInt(metricDisplay.innerText, 10);
            if(!isNaN(count)) metricDisplay.innerText = count + 1;
        });
        minusBtn.addEventListener('click', () => {
            let count = parseInt(metricDisplay.innerText, 10);
            if(!isNaN(count) && count > 0) metricDisplay.innerText = count - 1;
        });
    }

    // Photo Add Feedback
    const addPhotoBtn = document.getElementById('add-photo-btn');
    const photoGrid = document.getElementById('photo-grid');
    const photoCountBadge = document.getElementById('photo-count');
    
    // Handle i18n Translate
    const dictES = {
        "In Progress": "En Progreso",
        "Scheduled Time": "Hora Programada",
        "Open in Maps": "Abrir en Mapas",
        "Job Checklist": "Lista de Tareas",
        "Mowing": "Corte",
        "Front and back lawn, height 3.5\"": "Césped delantero y trasero, altura 3.5\"",
        "Edging": "Bordeado",
        "Driveway, walkway, and flower beds": "Entrada, pasillo y recuadros de flores",
        "Cleanup": "Limpieza",
        "Blow debris from all hard surfaces": "Elimine escombros de superficies duras",
        "Material Logging": "Registro de Materiales",
        "Fertilizer (Bermuda Blend)": "Fertilizante (Mezcla Bermuda)",
        "Add Material": "Agregar Material",
        "Job Evidence": "Evidencia",
        "Uploaded": "Subidos",
        "Add Photo": "Agregar Foto",
        "Complete Job": "Completar Trabajo",
        "Dashboard": "Panel",
        "Schedule": "Horario",
        "Inventory": "Inventario",
        "Clients": "Clientes"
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

    if (addPhotoBtn && photoGrid) {
        addPhotoBtn.addEventListener('click', () => {
            // Simulate adding photo
            const newPhoto = document.createElement('div');
            newPhoto.className = 'aspect-square rounded-lg overflow-hidden relative group bg-surface-container-highest animate-pulse transition-all shadow-sm';
            photoGrid.insertBefore(newPhoto, addPhotoBtn);
            
            setTimeout(() => {
                newPhoto.classList.remove('animate-pulse', 'bg-surface-container-highest');
                newPhoto.innerHTML = `
                    <div class="w-full h-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold text-[8px] uppercase tracking-widest text-center px-1">New Upload</div>
                    <div class="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <span class="material-symbols-outlined text-white text-sm" style="font-variation-settings: 'FILL' 1;">check</span>
                    </div>
                `;
                
                if (photoCountBadge) {
                    let count = parseInt(photoCountBadge.innerText, 10);
                    if(!isNaN(count)) photoCountBadge.innerText = count + 1;
                }
            }, 600);
        });
    }
});
