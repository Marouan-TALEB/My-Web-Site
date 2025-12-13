import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/profile-photo-v4.jpg";
import heroBg from "@/assets/hero-bg.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();

  const stats = [
    t.stats.aiDeepLearning,
    t.stats.computerVision,
    t.stats.ccnaCertified,
    t.stats.linuxAdmin,
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 lg:order-1 text-center lg:text-start"
          >
            <div className="flex items-center gap-2 mb-4 sm:mb-6 justify-center lg:justify-start">
              <div className="h-px w-8 sm:w-12 bg-primary" />
              <span className="text-primary font-medium text-sm sm:text-base">{t.hero.subtitle}</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3 sm:mb-4 leading-tight">
              {t.hero.greeting}{" "}
              <span className="text-gradient">{t.hero.name}</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground mb-3 sm:mb-4 max-w-lg mx-auto lg:mx-0">
              {t.hero.intro} <strong className="text-foreground">{t.hero.name}</strong>{t.hero.bio}{" "}
              <strong className="text-foreground">{t.hero.school}</strong>{t.hero.focus}
            </p>

            <p className="text-muted-foreground mb-6 sm:mb-8 max-w-lg mx-auto lg:mx-0 text-xs sm:text-sm leading-relaxed">
              {t.hero.specializing} <strong className="text-foreground">{t.hero.deepLearning}</strong>, <strong className="text-foreground">{t.hero.computerVision}</strong>, {t.hero.and} <strong className="text-foreground">{t.hero.medicalImage}</strong>.
              {t.hero.strongFoundation} <strong className="text-foreground">{t.hero.computerSystems}</strong>, <strong className="text-foreground">{t.hero.proxmox}</strong>, {t.hero.and} <strong className="text-foreground">{t.hero.network}</strong>.
              {t.hero.passionate} <strong className="text-foreground">{t.hero.healthcareAI}</strong> {t.hero.and} <strong className="text-foreground">{t.hero.clinical}</strong>.
              {t.hero.seeking} <strong className="text-foreground">{t.hero.impactful}</strong>.
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-12 justify-center lg:justify-start">
              <Button variant="hero" size="default" className="sm:text-base" asChild>
                <a href="#contact">{t.hero.letsTalk}</a>
              </Button>
              <Button variant="heroOutline" size="default" className="sm:text-base" asChild>
                <a href="#projects">{t.hero.viewProjects}</a>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-3 flex-wrap justify-center lg:justify-start">
              {stats.map((stat, index) => (
                <motion.span
                  key={stat}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-sm font-medium text-foreground"
                >
                  {stat}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />

              {/* Image Container */}
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/30 glow-effect">
                <img
                  src={profilePhoto}
                  alt="Marouan Taleb"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Social Links - Hidden on mobile, shown on larger screens */}
              <div className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 flex-col gap-3">
                <motion.a
                  href="https://github.com/marouan-taleb"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github size={20} />
                </motion.a>
                <motion.a
                  href="https://linkedin.com/in/taleb-marouan"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                >
                  <Linkedin size={20} />
                </motion.a>
                <motion.a
                  href="mailto:marouant40@gmail.com"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail size={20} />
                </motion.a>
              </div>

              {/* Mobile Social Links - Horizontal below image */}
              <div className="flex sm:hidden justify-center gap-4 mt-4">
                <motion.a
                  href="https://github.com/marouan-taleb"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github size={20} />
                </motion.a>
                <motion.a
                  href="https://linkedin.com/in/taleb-marouan"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                >
                  <Linkedin size={20} />
                </motion.a>
                <motion.a
                  href="mailto:marouant40@gmail.com"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail size={20} />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-sm">{t.hero.scrollDown}</span>
            <ArrowDown size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;