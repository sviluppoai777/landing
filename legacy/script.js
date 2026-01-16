// DOM Elements
const modal = document.getElementById('leadModal');
const openModalButtons = document.querySelectorAll('.open-modal');
const closeModalButton = document.querySelector('.close-modal');
const leadForm = document.getElementById('leadForm');

// Modal Logic
function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Event Listeners
openModalButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    });
});

closeModalButton.addEventListener('click', closeModal);

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Form Handling (WhatsApp Redirect)
function handleFormSubmit(event) {
    event.preventDefault();

    // Get Values
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const goal = document.getElementById('goal').value;
    
    // Map goals to readable text
    const goalMap = {
        'stress': 'Gestione Stress',
        'energy': 'Energia',
        'curiosity': 'Crescita Personale'
    };

    const goalText = goalMap[goal] || goal;

    // Construct WhatsApp Message
    const phoneNumber = "393331234567"; // Placeholder Number
    const message = `Ciao, sono ${name}. Ho ${age} anni e il mio obiettivo è: ${goalText}.
    
Confermo di aver letto che si tratta di un percorso professionale di Neotantra e vorrei verificare la mia idoneità.`;

    // Encode for URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Redirect
    window.location.href = whatsappUrl;
}
