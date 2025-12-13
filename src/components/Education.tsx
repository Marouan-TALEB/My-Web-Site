import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const educationData = [
  {
    period: "2024 – 2025",
    degree: "Cycle Ingénieur",
    field: "Génie Digital et Intelligence Artificielle",
    institution: "SupTech Santé",
    location: "Morocco",
    description: "Advanced engineering program focusing on AI, machine learning, deep learning, and digital transformation technologies.",
    current: true,
  },
  {
    period: "2022 – 2024",
    degree: "Diplôme de Technicien Spécialisé",
    field: "Infrastructures Digitales – Systèmes et Réseaux",
    institution: "ISTA",
    location: "Essaouira, Morocco",
    description: "Specialized training in network administration, system configuration, Cisco technologies, and digital infrastructure management.",
    current: false,
  },
  {
    period: "2021 – 2022",
    degree: "Baccalauréat",
    field: "Sciences Expérimentales – Option SVT",
    institution: "High School",
    location: "Morocco",
    description: "Scientific baccalaureate with focus on life sciences, building a strong foundation for technical studies.",
    current: false,
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm">
            Academic Background
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mt-4 mb-6">
            My <span className="text-gradient">Education</span> Journey
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From scientific foundations to specialized AI engineering, my academic path reflects a commitment to continuous learning and technological excellence.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary/20" />

          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 z-10">
                <div className={`w-4 h-4 rounded-full border-4 ${
                  edu.current 
                    ? "bg-primary border-primary/30 shadow-lg shadow-primary/50" 
                    : "bg-background border-primary/50"
                }`} />
              </div>

              {/* Content card */}
              <div className={`ml-8 md:ml-0 md:w-1/2 ${
                index % 2 === 0 ? "md:pr-12" : "md:pl-12"
              }`}>
                <div className={`glass-card p-6 rounded-2xl hover-lift ${
                  edu.current ? "border-primary/30" : ""
                }`}>
                  {edu.current && (
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full mb-4">
                      Current
                    </span>
                  )}
                  
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">{edu.period}</span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-foreground mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-primary font-medium mb-2">{edu.field}</p>

                  <div className="flex items-center gap-4 text-muted-foreground text-sm mb-4">
                    <div className="flex items-center gap-1">
                      <GraduationCap className="w-4 h-4" />
                      <span>{edu.institution}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
