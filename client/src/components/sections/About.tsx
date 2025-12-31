import { motion } from "framer-motion";
import { aboutText } from "@/lib/data";
import { CheckCircle } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">About Me</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {aboutText}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {[
              "Expert in modern web technologies and frameworks",
              "Passionate about creating user-friendly interfaces",
              "Strong problem-solving and analytical skills",
              "Experienced in agile and collaborative environments",
              "Continuous learner and tech enthusiast",
              "Committed to writing clean and maintainable code"
            ].map((point, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-base text-foreground">{point}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
