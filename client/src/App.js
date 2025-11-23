import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './pages';
import CarList from './pages/CarList';
import CarForm from './pages/CarForm';

import Header from "./pages/component/header";
import Footer from "./pages/component/footer";
function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <main className="container py-4">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/carslist" element={<CarList />} />
            <Route path="/addcar" element={<CarForm />} />
            <Route path="/edit/:id" element={<CarForm />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
