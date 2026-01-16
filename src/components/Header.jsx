import logo from '../../logo.png'; // Assuming logo is in public or src root, will fix path later

export default function Header({ openModal }) {
    return (
        <header className="main-header">
            <div className="logo-container">
                {/* We will place logo in public folder or import it */}
                <img src="/logo.png" alt="Tantra Flow Logo" className="logo-img" />
            </div>
            <nav>
                <a href="#problem">Il Problema</a>
                <a href="#metodo">Il Metodo</a>
                <a href="#chi-sono">Chi Sono</a>
            </nav>
            <button className="cta-button small" onClick={openModal}>Richiedi Consulto</button>

            <style jsx>{`
        .main-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 40px;
          background: rgba(10, 10, 10, 0.8);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          position: fixed;
          width: 100%;
          z-index: 1000;
          border-bottom: 1px solid var(--glass-border);
        }
        .logo-container { height: 60px; display: flex; align-items: center; }
        .logo-img { height: 100%; width: auto; object-fit: contain; }
        nav a { margin: 0 15px; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted); position: relative; }
        nav a:hover { color: var(--primary-gold); }
        nav a::after { content: ''; position: absolute; width: 0; height: 1px; bottom: -5px; left: 0; background-color: var(--primary-gold); transition: width 0.3s ease; }
        nav a:hover::after { width: 100%; }
        
        @media (max-width: 768px) {
            .main-header nav { display: none; }
        }
      `}</style>
        </header>
    );
}
