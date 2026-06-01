document.addEventListener("DOMContentLoaded", function() {
    // 1. Creiamo il pulsante e lo aggiungiamo alla pagina
    const btn = document.createElement('button');
    btn.id = 'btn-torcia';
    document.body.appendChild(btn);

    // 2. Controlliamo se l'utente aveva già spento la torcia nelle pagine precedenti
    const torciaState = localStorage.getItem('statoTorcia');
    
    if (torciaState === 'spenta') {
        // Se era spenta, la lasciamo spenta
        document.body.classList.remove('torcia-attiva');
        btn.innerHTML = '🔦 Prendi la torcia';
    } else {
        // Altrimenti la attiviamo di default
        document.body.classList.add('torcia-attiva');
        btn.innerHTML = '💡 Accendi la Luce';
    }

    // 3. Cosa succede quando clicchi il pulsante
    btn.addEventListener('click', function() {
        document.body.classList.toggle('torcia-attiva');
        
        // Aggiorniamo testo e memoria in base allo stato attuale
        if (document.body.classList.contains('torcia-attiva')) {
            btn.innerHTML = '💡 Accendi la Luce';
            localStorage.setItem('statoTorcia', 'accesa');
        } else {
            btn.innerHTML = '🔦 Prendi la torcia';
            localStorage.setItem('statoTorcia', 'spenta');
        }
    });
});

// 4. Aggiorniamo la posizione della torcia seguendo il mouse
document.addEventListener("mousemove", function(e) {
    // Eseguiamo il calcolo solo se la torcia è accesa, per non consumare memoria inutilmente
    if (document.body.classList.contains('torcia-attiva')) {
        document.documentElement.style.setProperty('--cursor-x', e.clientX + 'px');
        document.documentElement.style.setProperty('--cursor-y', e.clientY + 'px');
    }
});
