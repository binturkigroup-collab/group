import React from 'react';
import Navbar from '../components/Navbar';
import Footer from "../components/Footer";
import {Head} from "@inertiajs/react";

const Privacy = () => {
    return (
        <div className="min-h-screen bg-background">
            <Head
                title={'Privacy Policy'}
            >
            </Head>
            <Navbar />
            <div className="pt-24 pb-16 px-4 max-w-4xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-display text-gold-gradient mb-8">Privacy Policy</h1>

                <div className="space-y-6 text-foreground font-body leading-relaxed">
                    <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

                    <h2 className="text-xl font-display text-foreground mt-8">1. Information We Collect</h2>
                    <p className="text-muted-foreground">We collect information you provide directly to us, such as your name, email address, phone number, and any messages you send through our contact form.</p>

                    <h2 className="text-xl font-display text-foreground mt-8">2. How We Use Your Information</h2>
                    <p className="text-muted-foreground">We use the information we collect to respond to your inquiries, provide our services, and communicate with you about our offerings.</p>

                    <h2 className="text-xl font-display text-foreground mt-8">3. Information Sharing</h2>
                    <p className="text-muted-foreground">We do not sell, trade, or otherwise transfer your personal information to outside parties without your consent, except as required by law.</p>

                    <h2 className="text-xl font-display text-foreground mt-8">4. Data Security</h2>
                    <p className="text-muted-foreground">We implement appropriate security measures to protect your personal information against unauthorized access, alteration, or destruction.</p>

                    <h2 className="text-xl font-display text-foreground mt-8">5. Contact Us</h2>
                    <p className="text-muted-foreground">If you have any questions about this Privacy Policy, please contact us at info@binturkigroup.com.</p>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Privacy;
