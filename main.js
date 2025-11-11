const items = document.querySelectorAll('.item');
const zones = document.querySelectorAll('.zone');

items.forEach(item => {
    item.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', item.textContent);
        e.target.classList.add('dragging');
    });

    item.addEventListener('dragend', e => {
        e.target.classList.remove('dragging');
    });
});

zones.forEach(zone => {
    zone.addEventListener('dragover', e => {
        e.preventDefault();
        zone.classList.add('dragover');
    });

    zone.addEventListener('dragleave', () => {
        zone.classList.remove('dragover');
    });

    zone.addEventListener('drop', e => {
        e.preventDefault();
        zone.classList.remove('dragover');    
        
        const draggingItem = document.querySelector('.dragging');
        if (draggingItem) {
        zone.appendChild(draggingItem);
        };
    });
});