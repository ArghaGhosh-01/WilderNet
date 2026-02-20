import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import LandingPage from "./pages/LandingPage";
import WildlifePage from './pages/WildlifePage'
import BlogPage from "./pages/BlogPage";
import ContactPage from './pages/ContactPage';
import JoinPage from './pages/JoinPage';
import ProgramPage from './pages/ProgramPage';

const Router = () => {
    return (
        <>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path='/' element={<LandingPage />}/>
                    <Route path='/blog' element={<BlogPage />}/>
                    <Route path='/contact' element={<ContactPage />}/>
                    <Route path='/join' element={<JoinPage />} />
                    <Route path='/program' element={<ProgramPage />} />
                    <Route path='/wildlife' element={<WildlifePage/>} />
                </Routes>
                <Footer />
            </BrowserRouter>
        </>
    )
}

export default Router