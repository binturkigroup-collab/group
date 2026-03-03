import { motion } from "framer-motion";
import logo from "@/../assets/logo.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(37_45%_60%/0.06)_0%,transparent_70%)]" />

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <motion.img
          src={logo}
          alt="Bin Turki Group"
          className="w-48 h-48 md:w-64 md:h-64 object-contain mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        <motion.div
          className="w-24 h-px bg-gold-gradient mb-8"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />

        <motion.p
          className="text-muted-foreground text-lg md:text-xl font-body tracking-[0.3em] uppercase max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          Properties · Tourism · Excellence
        </motion.p>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <a
            href="#divisions"
            className="text-primary tracking-widest uppercase text-sm font-body hover:text-gold-light transition-colors"
          >
            Explore Our Divisions ↓
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
