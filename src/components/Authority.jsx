export default function Authority({ openModal }) {
    return (
        <section className="authority-section" id="chi-sono">
            <div className="container">
                <div className="auth-wrapper">
                    <div className="auth-image">
                        <div className="image-placeholder portrait"></div>
                    </div>
                    <div className="auth-content">
                        <h2>La Tua Guida nel Percorso</h2>
                        <p className="role">Operatrice Certificata Neotantra & Counselor</p>
                        <p>In un mondo pieno di confusione, il mio studio è un'oasi di autenticità. Non vendo illusioni o "fuga dalla realtà", ma strumenti concreti per abitarla con pienezza.</p>
                        <p>Il Tantra Flow non è per tutti. È per l'uomo che ha il coraggio di guardarsi dentro e la volontà di evolvere.</p>

                        <div className="scarcity-box">
                            <p>🔒 <strong>Posti Limitati:</strong> Accetto massimo 5 clienti al giorno per garantire la massima qualità energetica.</p>
                        </div>

                        <button className="cta-button big" onClick={openModal}>Verifica Disponibilità</button>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .authority-section { background: #0d0d0d; }
        .auth-wrapper { display: flex; gap: 80px; align-items: center; }
        .image-placeholder {
            width: 100%;
            background-color: #222;
            border-radius: 8px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.5);
            height: 600px;
            border: none;
            background: #1a1a1a;
            position: relative;
            overflow: hidden;
        }
        .auth-image .image-placeholder::after {
            content: '';
            position: absolute;
            top: -20px;
            left: -20px;
            right: 20px;
            bottom: 20px;
            border: 1px solid var(--primary-gold);
            z-index: -1;
            opacity: 0.5;
        }
        .role {
            color: var(--primary-gold);
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            margin-bottom: 30px;
        }
        .scarcity-box {
            background: rgba(212, 175, 55, 0.05);
            border-left: 3px solid var(--primary-gold);
            padding: 25px;
            margin-top: 40px;
            color: var(--primary-gold);
        }
        @media (max-width: 768px) {
            .auth-wrapper { flex-direction: column; gap: 40px; }
            .image-placeholder { height: 400px; }
        }
      `}</style>
        </section>
    );
}
