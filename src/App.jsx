import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Method from './components/Method';
import Authority from './components/Authority';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Modal from './components/Modal';
import './App.css';

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <div className="app-container">
            <Header openModal={openModal} />
            <Hero openModal={openModal} />
            <Problem openModal={openModal} />
            <Method openModal={openModal} />
            <Authority openModal={openModal} />
            <Testimonials openModal={openModal} />
            <Footer />
            <Modal isOpen={isModalOpen} onClose={closeModal} />
        </div>
    );
}

export default App;
