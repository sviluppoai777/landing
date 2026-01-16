export default function Problem({ openModal }) {
    return (
        <section className="problem-section" id="problem">
            <div className="container">
                <div className="problem-header">
                    <h2>Ti senti in trappola?</h2>
                    <p className="subtitle-pain">Hai successo nel lavoro, ma il resto della tua vita sembra... spento.</p>
                </div>

                <div className="pain-grid">
                    <div className="pain-card">
                        <div className="pain-icon">🛑</div>
                        <h3>Stress Cronico</h3>
                        <p>La mente non si ferma mai. Anche quando dovresti riposare, i pensieri lavorativi invadono il tuo spazio vitale, prosciugando ogni energia.</p>
                    </div>
                    <div className="pain-card">
                        <div className="pain-icon">❄️</div>
                        <h3>Freddezza Emotiva</h3>
                        <p>Ti senti distaccato, quasi anestetizzato. Le relazioni sembrano obblighi e l'intimità è diventata meccanica, priva di vera connessione.</p>
                    </div>
                    <div className="pain-card">
                        <div className="pain-icon">⚠️</div>
                        <h3>Performance Anxiety</h3>
                        <p>La paura di "non funzionare" o l'eiaculazione precoce stanno minando la tua autostima maschile. Il sesso è diventato un esame, non un piacere.</p>
                    </div>
                </div>

                <div className="agitation-box">
                    <p><strong>La verità?</strong> Continuare a ignorare questi segnali non farà altro che peggiorare la situazione. La palestra non basta. I viaggi non bastano. Hai bisogno di riconnetterti con la tua <em>essenza profonda</em>.</p>
                    <button className="cta-button big" onClick={openModal}>Voglio Uscire da Questo Stato</button>
                </div>
            </div>

            <style jsx>{`
        .problem-section {
            background-color: #050505;
            position: relative;
        }
        .subtitle-pain {
            font-size: 1.5rem;
            color: var(--text-muted);
            font-weight: 300;
        }
        .pain-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 40px;
            margin-bottom: 60px;
        }
        .pain-card {
            background: rgba(20, 20, 20, 0.5);
            padding: 40px 30px;
            border-radius: 8px;
            border: 1px solid rgba(255,255,255,0.03);
            transition: transform 0.3s ease, border-color 0.3s ease;
        }
        .pain-card:hover {
            transform: translateY(-5px);
            border-color: rgba(255,255,255,0.1);
            background: rgba(25, 25, 25, 0.8);
        }
        .pain-icon { font-size: 2.5rem; margin-bottom: 20px; }
        .pain-card h3 { color: var(--text-light); margin-bottom: 15px; font-size: 1.5rem; }
        .pain-card p { color: var(--text-muted); font-size: 1rem; }
        .agitation-box {
            background: linear-gradient(135deg, rgba(30,30,30,0.8), rgba(10,10,10,0.9));
            border-left: 4px solid var(--primary-gold);
            padding: 40px;
            border-radius: 0 8px 8px 0;
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
            box-shadow: 0 20px 50px rgba(0,0,0,0.3);
        }
        .agitation-box p { font-size: 1.3rem; color: var(--text-light); margin-bottom: 20px; }
        .agitation-box em { color: var(--primary-gold); font-style: italic; }
      `}</style>
        </section>
    );
}
