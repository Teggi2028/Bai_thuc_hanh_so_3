import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import AboutUs from './components/AboutUs';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

export default function App() {
  return (

    <Router>
      <ScrollToTop />

      <div className="app-shell">
        <header className="site-header">
          <div className="container header-inner">
            <Link className="brand" to="/">
              Viet Green
            </Link>
            <div className="nav-actions" style={{ display: 'flex', gap: '0.5rem' }}>
              <Link className="btn btn-secondary" to="/">Home</Link>
              <Link className="btn btn-secondary" to="/about-us">About Us</Link>
              <a className="btn btn-primary" href="#reservation">Đặt bàn</a>
            </div>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
          </Routes>

          <footer className="footer-section" id="reservation">
            <div className="container footer-content">
              <h2 className="section-heading">Đặt bàn ngay</h2>
              <p className="section-text">Gọi ngay +84 123 456 789 hoặc đến trực tiếp nhà hàng để trải nghiệm ẩm thực Việt đích thực.</p>
            </div>
          </footer>
        </main>
      </div>
    </Router>
  );
}
