import { useState } from 'react';

export default function Modal({ isOpen, onClose }) {
    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        // Get values from form
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const age = formData.get('age');
        const goal = formData.get('goal');

        // Map goals
        const goalMap = {
            'stress': 'Gestione Stress',
            'energy': 'Energia',
            'curiosity': 'Crescita Personale'
        };
        const goalText = goalMap[goal] || goal;

        // WhatsApp Logic
        const phoneNumber = "393331234567";
        const message = `Ciao, sono ${name}. Ho ${age} anni e il mio obiettivo è: ${goalText}.
    
Confermo di aver letto che si tratta di un percorso professionale di Neotantra e vorrei verificare la mia idoneità.`;

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.location.href = whatsappUrl;
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="close-modal" onClick={onClose}>&times;</button>
                <div className="modal-header">
                    <h3>Richiedi Idoneità al Percorso</h3>
                    <p>Compila il modulo per candidarti. Riceverai risposta diretta su WhatsApp.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Nome (o Pseudonimo)</label>
                        <input type="text" id="name" name="name" required placeholder="Il tuo nome" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="age">Fascia d'Età</label>
                        <select id="age" name="age" required>
                            <option value="">Seleziona...</option>
                            <option value="30-40">30 - 40 anni</option>
                            <option value="40-50">40 - 50 anni</option>
                            <option value="50+">Over 50</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="goal">Obiettivo Principale</label>
                        <select id="goal" name="goal" required>
                            <option value="">Seleziona...</option>
                            <option value="stress">Gestione Stress / Relax</option>
                            <option value="energy">Sblocco Energetico / Sessuale</option>
                            <option value="curiosity">Curiosità / Crescita Personale</option>
                        </select>
                    </div>

                    <div className="form-group checkbox-group">
                        <input type="checkbox" id="compliance" required />
                        <label htmlFor="compliance">Dichiaro di cercare un <strong>percorso olistico professionale</strong> e di essere consapevole che NON vengono offerti servizi sessuali.</label>
                    </div>

                    <div className="form-group checkbox-group">
                        <input type="checkbox" id="privacy" required />
                        <label htmlFor="privacy">Accetto l'informativa sulla privacy.</label>
                    </div>

                    <button type="submit" className="cta-button full-width">Invia Candidatura su WhatsApp</button>
                </form>
            </div>

            <style jsx>{`
        .modal-backdrop {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
        }
        .modal-content {
            background: #141414;
            padding: 40px;
            width: 90%;
            max-width: 500px;
            border: 1px solid var(--primary-gold);
            position: relative;
            border-radius: 8px;
            box-shadow: 0 0 50px rgba(0,0,0,0.8);
        }
        .close-modal {
            position: absolute;
            top: 10px;
            right: 20px;
            background: none;
            border: none;
            color: var(--text-light);
            font-size: 2rem;
            cursor: pointer;
        }
        .modal-header { text-align: center; margin-bottom: 30px; }
        .modal-header h3 { margin-bottom: 10px; color: var(--primary-gold); }
        .form-group { margin-bottom: 20px; }
        label { display: block; margin-bottom: 5px; font-size: 0.9rem; color: var(--text-muted); }
        input[type="text"], select {
            width: 100%;
            padding: 12px;
            background: #000;
            border: 1px solid #333;
            color: var(--text-light);
            font-family: var(--font-body);
        }
        input[type="text"]:focus, select:focus { border-color: var(--primary-gold); outline: none; }
        .checkbox-group { display: flex; align-items: flex-start; gap: 10px; }
        .checkbox-group input { margin-top: 4px; }
      `}</style>
        </div>
    );
}
