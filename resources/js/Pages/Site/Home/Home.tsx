import React from "react";
import {Head} from "@inertiajs/react";
import Navbar from "@/Pages/Site/components/Navbar";
import BannerSection from "@/Pages/Site/components/BannerSection";
import GatewaySection from "../components/GatewaySection";
import AboutSection from "@/Pages/Site/components/AboutSection";
import ContactSection from "@/Pages/Site/components/ContactSection";
import Footer from "@/Pages/Site/components/Footer";

const Home = () => {
    return (
        <div className="min-h-screen bg-background">
            <Head
                title={'Home'}
            >
                {/*<SEO*/}
                {/*    title="Home"*/}
                {/*    description="Discover luxury real estate in Dubai with top developers like Emaar, Damac, and Nakheel. Browse premium properties, off-plan projects, and investment opportunities."*/}
                {/*    canonical="https://prestigepropertydxb.com/"*/}
                {/*    structuredData={[...communities, ...projects, ...developers, ...properties, ...aboutUs]}*/}
                {/*/>*/}
            </Head>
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
