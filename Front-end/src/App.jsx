import React from "react";
import './App.css';
import '../bootstrap/css/bootstrap.min.css';
import '../bootstrap/js/bootstrap.bundle.min.js';
import '../images/WhatsApp Image 2025-11-04 à 11.30.09_83ecf872.jpg';

function App() {
  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#accueil">
            <img src= "../images/WhatsApp Image 2025-11-04 à 11.30.09_83ecf872.jpg" alt="EPJ Logo" style={{height: '80px', width: '80px'}} />
          </a>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link" href="#accueil">Accueil</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#apropos">À Propos</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#evenements">Événements</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#galerie">Galerie</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <section id="accueil" className="hero-section">
        <div className="hero-background"></div>
        <div className="container text-center text-white hero-content">
          <div className="wishes-section">
            <li className="nav-item">
                <a className="nav-link" href="#servir">JE SOUHAITE SERVIR À L'EPJ</a>
              </li>
            <br />
            <li className="nav-item">
                <a className="nav-link" href="#contact">JE SOUHAITE FAIRE LA PRIÈRE DU SALUT</a>
              </li>
          </div>
          <h2 className="church-name">ÉGLISE JEUNES PRODIGES</h2>
          <p className="slogan mb-5">POUR LES JEUNES, PAR LES JEUNES</p>
          <div className="cta-section">
            <div className="cta-box">
              <p className="cta-text">Rejoins nous cette semaine</p>
            </div>
            <div className="cta-box">
              <p className="cta-text">Regarder nos cultes en ligne</p>
            </div>
          </div>
          <div className="scroll-indicator">
            <p className="mb-2">Défiler vers le bas</p>
            <div className="scroll-arrow">↓</div>
          </div>
        </div>
      </section>

      <section id="apropos" className="section-dark text-white">
        <div className="container">
          <h2 className="section-title">À Propos</h2>
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <div className="img-placeholder">Image ici</div>
            </div>
            <div className="col-md-6">
              <p className="lead" style={{color: 'rgba(255,255,255,0.8)', lineHeight: '1.8'}}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <p className="lead" style={{color: 'rgba(255,255,255,0.8)', lineHeight: '1.8'}}>
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="evenements" className="section-darker text-white">
        <div className="container">
          <h2 className="section-title">Événements à Venir</h2>
          <div className="row">
            {[1, 2, 3].map(item => (
              <div key={item} className="col-md-4 mb-4">
                <div className="card card-dark h-100 text-white p-0">
                  <div className="card-img-placeholder">Image {item}</div>
                  <div className="p-4">
                    <h5 className="card-title mb-3">Événement {item}</h5>
                    <p style={{color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem'}}>Date: 15 Novembre 2025</p>
                    <p style={{color: 'rgba(255,255,255,0.7)', lineHeight: '1.6'}}>
                      Description de l'événement ici. Un aperçu rapide de ce qui va se passer.
                    </p>
                    <button className="btn btn-modern mt-3">En savoir plus</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="galerie" className="section-dark text-white">
        <div className="container">
          <h2 className="section-title">Galerie</h2>
          <div className="row g-3">
            {[1,2,3,4,5,6,7,8].map(item => (
              <div key={item} className="col-6 col-md-3">
                <div className="gallery-item">Photo {item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-darker text-white">
        <div className="container">
          <h2 className="section-title">Contactez-nous</h2>
          <div className="row">
            <div className="col-md-6 mb-4 mb-md-0">
              <h3 className="mb-4" style={{fontWeight: '700', letterSpacing: '1px'}}>Informations</h3>
              <div className="mb-4">
                <strong style={{color: 'rgba(255,255,255,0.9)'}}>📍 Adresse</strong>
                <p style={{color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem'}}>Votre adresse ici</p>
              </div>
              <div className="mb-4">
                <strong style={{color: 'rgba(255,255,255,0.9)'}}>📧 Email</strong>
                <p style={{color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem'}}>email@example.com</p>
              </div>
              <div className="mb-4">
                <strong style={{color: 'rgba(255,255,255,0.9)'}}>📞 Téléphone</strong>
                <p style={{color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem'}}>+229 XX XX XX XX</p>
              </div>
            </div>
            <div className="col-md-6">
              <input type="text" className="form-control form-control-dark mb-3" placeholder="Votre nom" />
              <input type="email" className="form-control form-control-dark mb-3" placeholder="Votre email" />
              <textarea className="form-control form-control-dark mb-3" rows="5" placeholder="Votre message"></textarea>
              <button className="btn btn-modern w-100">Envoyer</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="text-center text-white">
        <div className="container">
          <p className="mb-3" style={{color: 'rgba(255,255,255,0.6)'}}>&copy; 2025 Votre Nom. Tous droits réservés.</p>
          <div>
            <a href="#" className="text-decoration-none me-3">Facebook</a>
            <a href="#" className="text-decoration-none me-3">Instagram</a>
            <a href="#" className="text-decoration-none">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;