import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import PatientsPage from "./components/PatientsPage";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/patients" element={<PatientsPage />} />
        <Route
          path="/about"
          element={
            <div className="about_">
              <h2>About Us</h2>
              <p>
                At Jarurat Care Foundation, we understand that facing cancer can
                be overwhelming, and no one should have to go through it alone.
                That’s why we’ve made it our mission to stand by those affected
                by cancer, offering unwavering support every step of the way.
                We’re a community-driven NGO dedicated to bringing hope, care,
                and strength to patients, caregivers, and healthcare
                professionals across India. Our focus is on creating a warm and
                inclusive space where everyone’s needs are heard and met.
                Whether it’s providing a comforting word, nutritional advice, or
                practical help, we’re here to make the journey a little easier.
                We work closely with healthcare providers, volunteers, and
                generous donors to reach those who need us most, ensuring that
                no one is left without the support they deserve.
              </p>
            </div>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
