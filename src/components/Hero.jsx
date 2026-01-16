export default function Hero({ openModal }) {
    return (
        <section className="hero">
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <span className="pre-headline">Per l'Uomo Professionista e Consapevole</span>
                <h1>Riscopri la tua <br /><em>Energia Maschile</em></h1>
                <p className="sub-headline">Un percorso di Neotantra professionale per trasformare lo stress in potenza, riconnettersi con il corpo e vivere una sessualità consapevole.</p>

                <div className="trust-badge-hero">
                    <span className="icon">✨</span> 100% Percorso Olistico - No Servizi Adult
                </div>

                <button className="cta-button big" onClick={openModal}>Verifica Idoneità al Percorso</button>
            </div>

            <style jsx>{`
        .hero {
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            position: relative;
            background: radial-gradient(circle at center, #1f1f1f 0%, #000000 100%);
            padding: 0 20px;
        }
        .hero-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle, transparent 20%, #000 100%);
        }
        .hero-content {
            position: relative;
            z-index: 2;
            max-width: 900px;
        }
        .pre-headline {
            color: var(--primary-gold);
            text-transform: uppercase;
            letter-spacing: 4px;
            font-size: 0.8rem;
            display: block;
            margin-bottom: 20px;
            opacity: 0.9;
        }
        .hero h1 {
            font-size: 4.5rem;
            line-height: 1.1;
            color: var(--text-light);
            margin-bottom: 20px;
            text-shadow: 0 0 30px rgba(0,0,0,0.5);
        }
        .hero h1 em {
            color: var(--primary-gold);
            font-style: italic;
            background: linear-gradient(to right, #D4AF37, #F0E68C);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .sub-headline {
            font-size: 1.3rem;
            color: var(--text-muted);
            margin-bottom: 40px;
            font-weight: 300;
            max-width: 700px;
            margin-left: auto;
            margin-right: auto;
        }
        .trust-badge-hero {
            background: rgba(255, 255, 255, 0.03);
            padding: 8px 20px;
            border-radius: 50px;
            display: inline-block;
            margin-bottom: 30px;
            font-size: 0.9rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(5px);
        }

        @media (max-width: 768px) {
            .hero h1 { font-size: 2.5rem; }
        }
      `}</style>
        </section>
    );
}
