/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AdminProvider } from './context/AdminContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Nutrition from './components/Nutrition';
import Workouts from './components/Workouts';
import Trainers from './components/Trainers';
import Membership from './components/Membership';
import Gallery from './components/Gallery';
import Schedule from './components/Schedule';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminDashboard from './pages/AdminDashboard';
import Cabinet from './pages/Cabinet';

function LandingPage() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Nutrition />
      <Workouts />
      <Trainers />
      <Membership />
      <Gallery />
      <Schedule />
      <Contact />
      <Footer />
    </main>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="/cabinet" element={<Cabinet />} />
        </Routes>
      </Router>
    </AdminProvider>
  );
}
