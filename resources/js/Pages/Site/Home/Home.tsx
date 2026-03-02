import React from "react";
import Navbar from "@/Pages/Site/components/Navbar";
import BannerSection from "@/Pages/Site/components/BannerSection";
import GatewaySection from "../components/GatewaySection";
import AboutSection from "@/Pages/Site/components/AboutSection";
import ContactSection from "@/Pages/Site/components/ContactSection";
import Footer from "@/Pages/Site/components/Footer";

const Home = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar/>
            <BannerSection/>

            <GatewaySection/>
            <AboutSection/>
            <ContactSection/>
            <Footer/>
        </div>
    );
}
export default Home;
