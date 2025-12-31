import { motion } from "framer-motion";
import { experience, education } from "@/lib/data";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8">
          
          {/* Experience Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-10 flex items-center gap-3"
            >
              <Briefcase className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold font-heading">Experience</h2>
            </motion.div>

            <div className="space-y-12">
              {experience.map((job, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-8 border-l border-primary/30"
                >
                  <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-primary" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="text-xl font-bold">{job.role}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1 sm:mt-0">
                      <Calendar className="w-3 h-3" />
                      <span>{job.period}</span>
                    </div>
                  </div>
                  
                  <h4 className="text-lg text-primary mb-3 font-medium">{job.company}</h4>
                  <p className="text-muted-foreground">{job.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-10 flex items-center gap-3"
            >
              <GraduationCap className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold font-heading">Education</h2>
            </motion.div>

            <div className="space-y-12">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-8 border-l border-primary/30"
                >
                  <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-primary" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="text-xl font-bold">{edu.degree}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1 sm:mt-0">
                      <Calendar className="w-3 h-3" />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                  
                  <h4 className="text-lg text-primary mb-3 font-medium">{edu.institution}</h4>
                  <p className="text-muted-foreground">{edu.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
