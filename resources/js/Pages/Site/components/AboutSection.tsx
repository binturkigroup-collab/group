import { motion } from "framer-motion";
import { Award, Users, Globe, Shield } from "lucide-react";

const values = [
  { icon: Award, title: "Excellence", description: "Unwavering commitment to the highest standards in everything we do." },
  { icon: Users, title: "Integrity", description: "Building trust through transparency and ethical business practices." },
  { icon: Globe, title: "Innovation", description: "Embracing forward-thinking solutions that shape the future." },
  { icon: Shield, title: "Trust", description: "Decades of reliability that our partners and clients depend on." },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-display text-gold-gradient mb-4">
            About Us
          </h2>
          <div className="w-16 h-px bg-gold-gradient mx-auto mb-8" />
          <p className="text-muted-foreground font-body text-lg max-w-3xl mx-auto leading-relaxed">
            Bin Turki Group is a diversified conglomerate with a legacy of excellence spanning real estate
            and tourism. Our commitment to quality, innovation, and customer satisfaction has positioned
            us as a trusted name across the region. We strive to create value, foster growth, and deliver
            exceptional experiences through our subsidiaries.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              className="text-center p-6 rounded-lg bg-card border border-border hover:border-primary/30 transition-colors duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <value.icon className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-display text-lg text-foreground mb-2">{value.title}</h3>
              <p className="text-muted-foreground text-sm font-body">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
