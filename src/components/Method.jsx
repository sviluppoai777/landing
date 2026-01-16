export default function Method({ openModal }) {
    return (
        <section className="method-section" id="metodo">
            <div className="container">
                <div className="section-header">
                    <h2>Il Metodo Tantra Flow</h2>
                    <p>Non è un massaggio. È una tecnologia interiore per riattivare il tuo sentire.</p>
                </div>

                <div className="cards-grid">
                    <div className="card">
                        <div className="card-icon">⚡</div>
                        <h3>Tantra Flow (In Presenza)</h3>
                        <p>Un rituale sensoriale guidato. Attraverso il tocco consapevole e il respiro, andiamo a sciogliere i blocchi emotivi che trattengono la tua energia.</p>
                        <ul className="features">
                            <li>Reset del Sistema Nervoso</li>
                            <li>Rilascio delle tensioni pelviche</li>
                            <li>Risveglio della sensibilità corporea</li>
                        </ul>
                        <button className="cta-button full-width" onClick={openModal}>Candidati per la Sessione</button>
                    </div>
                    <div className="card">
                        <div className="card-icon">🌐</div>
                        <h3>TCC Online (Remoto)</h3>
                        <p>Mentoring strategico. Impariamo a gestire l'energia sessuale (ritenzione, sublimazione) e a portarla nel business e nelle relazioni.</p>
                        <ul className="features">
                            <li>Gestione Eiaculatoria</li>
                            <li>Focus Mentale e Chiarezza</li>
                            <li>Integrazione nella vita quotidiana</li>
                        </ul>
                        <button className="cta-button full-width" onClick={openModal}>Richiedi Coaching Online</button>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .method-section {
            background-color: var(--bg-card);
            background-image: radial-gradient(circle at top right, rgba(212, 175, 55, 0.05), transparent 40%);
        }
        .cards-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 40px;
        }
        .card {
            background: var(--glass-bg);
            padding: 50px 40px;
            border: 1px solid var(--glass-border);
            border-radius: 8px;
            transition: all 0.4s ease;
            position: relative;
            overflow: hidden;
        }
        .card:hover {
            transform: translateY(-10px);
            border-color: rgba(212, 175, 55, 0.3);
            box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }
        .card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: linear-gradient(90deg, transparent, var(--primary-gold), transparent);
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        .card:hover::before { opacity: 1; }
        .card-icon {
            font-size: 3rem;
            margin-bottom: 25px;
            background: -webkit-linear-gradient(#D4AF37, #B8860B);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .features {
            list-style: none;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid rgba(255,255,255,0.05);
        }
        .features li {
            font-size: 0.9rem;
            color: var(--text-muted);
            margin-bottom: 10px;
        }
        .features li::before {
            content: "•";
            color: var(--primary-gold);
            margin-right: 10px;
        }
      `}</style>
        </section>
    );
}
