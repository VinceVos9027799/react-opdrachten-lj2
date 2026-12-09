import { BrowserRouter, Route, Routes } from 'react-router';
import './App.css';
import Layout from './components/Layout';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Home from './Pages/Home';
import Navigation from './Pages/Navigation';
import NoPage from './Pages/NoPage';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Navigation />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NoPage />} />
          </Routes>
        </main>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
