import React from "react";
import { Routes, Route } from "react-router-dom";
import { registerSW } from 'virtual:pwa-register';
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ServiceDetails from "./pages/ServiceDetails";
import Cards from './components/Cards'
import Cropprice from "./pages/Cropprice";
import Forum from "./pages/Forum";
import Footer from "./components/Footer";
import About from "./components/About";
// import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Cards/>}/>
        <Route path="/serviceDetails" element={<ServiceDetails />} />
        <Route path="/CropPrice" element={<Cropprice/>}/>
        <Route path="/forum" element={<Forum/>}/>
        <Route path="/about" element={<About/>}/>
        
      </Routes>
      <Footer/>
    </>
  );
};

export default App;





