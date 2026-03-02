import { motion } from "framer-motion";
import { Building2, Plane } from "lucide-react";
import propertiesBg from "@/../assets/properties-bg.jpg";
import tourismBg from "@/../assets/tourism-bg.jpg";

const gateways = [
  {
    title: "Bin Turki Properties",
    description: "Premium real estate solutions crafted with excellence and precision across the region.",
    url: "https://binturkiproperties.com/",
    image: propertiesBg,
    icon: Building2,
  },
  {
    title: "Bin Turki Tourism",
    description: "Curated travel experiences and luxury hospitality services that redefine exploration.",
    url: "https://binturkitravels.com/",
    image: tourismBg,
    icon: Plane,
  },
];

const GatewaySection = () => {
  return (
    <section id="divisions" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-display text-gold-gradient mb-4">
            Our Divisions
          </h2>
          <div className="w-16 h-px bg-gold-gradient mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {gateways.map((gateway, index) => (
            <motion.a
              key={gateway.title}
              href={gateway.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-lg aspect-[4/3] block gold-glow hover:shadow-[0_0_50px_hsl(37_45%_60%/0.25)] transition-shadow duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
            >
              <img
                src={gateway.image}
                alt={gateway.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />

              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <gateway.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-2xl md:text-3xl font-display text-foreground mb-2">
                  {gateway.title}
                </h3>
                <p className="text-muted-foreground font-body mb-4 max-w-sm">
                  {gateway.description}
                </p>
                <span className="text-primary text-sm font-body tracking-widest uppercase group-hover:tracking-[0.4em] transition-all duration-300">
                  Visit Website →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GatewaySection;
