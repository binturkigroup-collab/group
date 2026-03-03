import React from 'react';
import Navbar from '../components/Navbar';
import Footer from "../components/Footer";
import {Head} from "@inertiajs/react";


const Conditions = () => {
    return (
        <div className="min-h-screen bg-background">
            <Head
                title={'Terms & Conditions'}
            >
            </Head>
            <Navbar />
            <div className="pt-24 pb-16 px-4 max-w-4xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-display text-gold-gradient mb-8">Terms & Conditions</h1>

                <div className="space-y-6 text-foreground font-body leading-relaxed">
                    <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

                    <h2 className="text-xl font-display text-foreground mt-8">1. Acceptance of Terms</h2>
                    <p className="text-muted-foreground">By accessing and using this website, you accept and agree to be bound by these Terms and Conditions.</p>

                    <h2 className="text-xl font-display text-foreground mt-8">2. Use of Website</h2>
                    <p className="text-muted-foreground">You agree to use this website only for lawful purposes and in a way that does not infringe upon the rights of others.</p>

                    <h2 className="text-xl font-display text-foreground mt-8">3. Intellectual Property</h2>
                    <p className="text-muted-foreground">All content on this website, including logos, text, images, and design, is the property of Bin Turki Group and is protected by applicable intellectual property laws.</p>

                    <h2 className="text-xl font-display text-foreground mt-8">4. Limitation of Liability</h2>
                    <p className="text-muted-foreground">Bin Turki Group shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use of this website.</p>

                    <h2 className="text-xl font-display text-foreground mt-8">5. Changes to Terms</h2>
                    <p className="text-muted-foreground">We reserve the right to modify these terms at any time. Continued use of the website constitutes acceptance of updated terms.</p>

                    <h2 className="text-xl font-display text-foreground mt-8">6. Contact</h2>
                    <p className="text-muted-foreground">For questions regarding these Terms & Conditions, contact us at info@binturkigroup.com.</p>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Conditions;
