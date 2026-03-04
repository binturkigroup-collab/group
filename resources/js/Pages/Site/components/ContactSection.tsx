import { motion } from "framer-motion";
import React, { useState } from "react";
import { Button } from "@/Pages/Site/components/ui/button";
import { Input } from "@/Pages/Site/components/ui/input";
import { Textarea } from "@/Pages/Site/components/ui/textarea";
import { useToast } from "@/Pages/Site/hooks/use-toast";
import { Mail, Phone, MapPin } from "lucide-react";
import { z } from "zod";
import {Container} from "typedi";
import "reflect-metadata";
import EmailService from "@/Services/NotificationService/EmailService/EmailService"
import ReCAPTCHA from "react-google-recaptcha";
import useRecaptcha from "@/Hooks/useRecaptcha";
import useSnackbarHook from "@/Hooks/SnackbarHook";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().min(1, "Email is required").email("Please enter a valid email address").max(255),
  phone: z.string().trim().max(20, "Phone number is too long").optional().or(z.literal("")),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message must be less than 1000 characters"),
});

type FormErrors = Partial<Record<keyof z.infer<typeof contactSchema>, string>>;

const ContactSection = () => {
    const emailService = Container.get(EmailService);
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});

    const { capchaToken, recaptchaRef, handleRecaptcha } = useRecaptcha();
    const [disabled, setDisabled] = React.useState(false);

    // =========================================================================================
    // Snackbar configuration section:

    const {snackbar, setSnackbar, handleClose} =
        useSnackbarHook({open: false, message: '', severity: "success"});

    // =========================================================================================

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(formData);
      if (!capchaToken) return;

      setDisabled(true)

    if (!result.success) {
      const fieldErrors: FormErrors = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof FormErrors;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("message", formData.message);

    setErrors({});

    emailService.sendEmail(data)
        .then((response) => {
            setDisabled(false)
            toast({
                title: "Message Sent",
                description: "Thank you for contacting us. We'll get back to you shortly.",
            });
            setFormData({ name: "", email: "", phone: "", message: "" });
        })
        .catch((error) => {
            setDisabled(false)
            toast({
                title: "Error",
                description: "Error Happened while sending email.",
            });
        });

    toast({
      title: "Message Sent",
      description: "Thank you for contacting us. We'll get back to you shortly.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field as keyof FormErrors]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  return (
    <section id="contact" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-display text-gold-gradient mb-4">
            Contact Us
          </h2>
          <div className="w-16 h-px bg-gold-gradient mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-display text-2xl text-foreground mb-6">Get in Touch</h3>
            <p className="text-muted-foreground font-body mb-8 leading-relaxed">
              We'd love to hear from you. Whether you have a question about our services,
              partnerships, or anything else, our team is ready to answer all your questions.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-foreground font-body">info@binturkigroup.com</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-foreground font-body">+966 XX XXX XXXX</span>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-foreground font-body">Dubai - UAE</span>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div>
              <Input
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className={`bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary ${errors.name ? "border-destructive" : ""}`}
              />
              {errors.name && <p className="text-destructive text-sm mt-1 font-body">{errors.name}</p>}
            </div>
            <div>
              <Input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className={`bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary ${errors.email ? "border-destructive" : ""}`}
              />
              {errors.email && <p className="text-destructive text-sm mt-1 font-body">{errors.email}</p>}
            </div>
            <div>
              <Input
                type="tel"
                placeholder="Your Phone (optional)"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className={`bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary ${errors.phone ? "border-destructive" : ""}`}
              />
              {errors.phone && <p className="text-destructive text-sm mt-1 font-body">{errors.phone}</p>}
            </div>
            <div>
              <Textarea
                placeholder="Your Message"
                rows={5}
                value={formData.message}
                onChange={(e) => handleChange("message", e.target.value)}
                className={`bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary resize-none ${errors.message ? "border-destructive" : ""}`}
              />
              {errors.message && <p className="text-destructive text-sm mt-1 font-body">{errors.message}</p>}
            </div>
              <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                  onChange={handleRecaptcha}
              />
            <Button
                disabled={disabled}
              type="submit"
              className="w-full bg-gold-gradient text-primary-foreground font-body tracking-widest uppercase hover:opacity-90 transition-opacity"
            >
              Send Message
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
