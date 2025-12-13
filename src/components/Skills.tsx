import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import ciscoLogo from "@/assets/cisco-logo.jpg";
import dockerLogo from "@/assets/docker-logo.png";
import dataScienceLogo from "@/assets/365-data-science-logo.jpg";



const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const skillCategories = [
    {
      title: t.skills.aiDataScience,
      skills: [
        { name: "Deep Learning", level: 90 },
        { name: "Machine Learning", level: 85 },
        { name: "Computer Vision", level: 88 },
        { name: "Medical Imaging", level: 82 },
        { name: "NLP (Natural Language Processing)", level: 85 },
      ],
    },
    {
      title: t.skills.cloudVirtualization,
      skills: [
        { name: "Proxmox / VMware / VirtualBox", level: 90 },
        { name: "VMs & Containers (Docker)", level: 85 },
        { name: "Cloud Computing Fundamentals", level: 80 },
      ],
    },
    {
      title: t.skills.networkingSystems,
      skills: [
        { name: "CCNA-Level Networking", level: 88 },
        { name: "Routing & Switching", level: 85 },
        { name: "Linux System Admin", level: 90 },
        { name: "Bash & PowerShell Scripting", level: 82 },
        { name: "Tools: Wireshark, Packet Tracer", level: 85 },
      ],
    },
    {
      title: t.skills.softwareDev,
      skills: [
        { name: "Python", level: 95 },
        { name: "HTML / CSS / JavaScript", level: 85 },
        { name: "PHP", level: 75 },
        { name: "Oracle Database & SQL", level: 80 },
      ],
    },
    {
      title: t.skills.creative3d,
      skills: [
        { name: "Blender (Modeling & Rendering)", level: 85 },
      ],
    },
    {
      title: t.skills.engineering,
      skills: [
        { name: "Microcontroller (Arduino)", level: 80 },
        { name: "3D Technical Modeling (SolidWorks)", level: 75 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 relative bg-card/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            {t.skills.sectionTitle}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-2">
            {t.skills.heading} <span className="text-gradient">{t.skills.headingHighlight}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            {t.skills.description}
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.1 }}
              className="glass-card p-6 rounded-2xl hover-lift"
            >
              <h3 className="font-heading text-xl font-semibold text-foreground mb-6">
                {category.title}
              </h3>
              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">
                        {skill.name}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{
                          duration: 1,
                          delay: 0.5 + categoryIndex * 0.1 + skillIndex * 0.05,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full"
                        style={{
                          background: "var(--gradient-primary)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="glass-card p-8 rounded-2xl max-w-4xl mx-auto"
        >
          <h3 className="font-heading text-2xl font-semibold text-foreground mb-8 text-center">
            {t.skills.certifications}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* AI Ethics */}
            <div className="flex flex-col items-center p-4 rounded-xl bg-background/50 hover:bg-background/80 transition-colors border border-border/50">
              <div className="w-16 h-16 mb-4 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-sm p-2">
                <img src={dataScienceLogo} alt="365 Data Science" className="w-full h-full object-contain rounded-full" />
              </div>
              <h4 className="font-semibold text-foreground text-center">AI Ethics</h4>
              <p className="text-sm text-muted-foreground text-center">365 Data Science</p>
            </div>

            {/* Docker */}
            <div className="flex flex-col items-center p-4 rounded-xl bg-background/50 hover:bg-background/80 transition-colors border border-border/50">
              <div className="w-16 h-16 mb-4 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-sm p-2">
                <img src={dockerLogo} alt="Docker" className="w-full h-full object-contain rounded-full" />
              </div>
              <h4 className="font-semibold text-foreground text-center">Docker Essentials</h4>
              <p className="text-sm text-muted-foreground text-center">Docker</p>
            </div>

            {/* CCNA */}
            <div className="flex flex-col items-center p-4 rounded-xl bg-background/50 hover:bg-background/80 transition-colors border border-border/50">
              <div className="w-16 h-16 mb-4 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-sm p-2">
                <img src={ciscoLogo} alt="Cisco" className="w-full h-full object-contain rounded-full" />
              </div>
              <h4 className="font-semibold text-foreground text-center">CCNA</h4>
              <p className="text-sm text-muted-foreground text-center">Cisco</p>
            </div>
          </div>

          <div className="text-center">
            <a
              href="https://www.linkedin.com/in/taleb-marouan/details/certifications/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-primary hover:text-primary/80 font-medium transition-colors group"
            >
              See more
              <svg
                className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;