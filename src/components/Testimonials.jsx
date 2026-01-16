export default function Testimonials({ openModal }) {
    return (
        <section className="testimonials-section">
            <div className="container">
                <h2>Hanno ritrovato il loro potere</h2>
                <div className="reviews-grid">
                    <div className="review">
                        <p className="quote">"Non sapevo cosa aspettarmi. Pensavo fosse un massaggio. Invece ho pianto, ho riso, mi sono sentito vivo per la prima volta dopo 10 anni."</p>
                        <div className="author">- Marco, 45, Imprenditore</div>
                    </div>
                    <div className="review">
                        <p className="quote">"La mia ansia da prestazione è sparita. Non perché ho imparato un 'trucco', ma perché ho imparato a stare nel mio corpo. Grazie."</p>
                        <div className="author">- Luca, 52, Avvocato</div>
                    </div>
                </div>
                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <button className="cta-button big" onClick={openModal}>Leggi Altre Storie & Candidati</button>
                </div>
            </div>

            <style jsx>{`
        .testimonials-section {
            background: var(--bg-card);
            text-align: center;
            position: relative;
        }
        .reviews-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 50px;
        }
        .review { position: relative; }
        .review::before {
            content: '"';
            font-family: var(--font-heading);
            font-size: 10rem;
            position: absolute;
            top: -60px;
            left: 50%;
            transform: translateX(-50%);
            color: rgba(255,255,255,0.03);
            z-index: 0;
        }
        .quote {
            font-family: var(--font-heading);
            font-size: 1.6rem;
            font-style: italic;
            color: var(--text-light);
            margin-bottom: 25px;
            position: relative;
            z-index: 1;
        }
        .author {
            color: var(--primary-gold);
            font-weight: 700;
            letter-spacing: 1px;
        }
      `}</style>
        </section>
    );
}
