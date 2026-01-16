export default function Footer() {
    return (
        <footer>
            <div className="container">
                <div className="logo-footer">
                    <img src="/logo.png" alt="Tantra Flow Logo" style={{ height: '60px', opacity: 0.8 }} />
                </div>
                <p>&copy; 2024 TantraFlow Professional. Tutti i diritti riservati.</p>
                <p className="disclaimer">Questo sito promuove esclusivamente percorsi di benessere olistico e crescita personale. Non vengono offerti servizi di natura sessuale o escorting.</p>
            </div>

            <style jsx>{`
        footer {
            padding: 40px 0;
            text-align: center;
            border-top: 1px solid rgba(255,255,255,0.05);
        }
        .disclaimer {
            color: var(--text-muted);
            font-size: 0.8rem;
            margin-top: 10px;
            opacity: 0.7;
        }
      `}</style>
        </footer>
    );
}
