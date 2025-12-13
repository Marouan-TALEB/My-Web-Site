import { motion, AnimatePresence } from "framer-motion";
import { Palette, X, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { useTheme, colorThemes, ColorTheme } from "@/contexts/ThemeContext";

const ThemeSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { colorTheme, mode, setColorTheme, toggleMode } = useTheme();

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-110 transition-transform"
        whileHover={{ rotate: 15 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open theme settings"
      >
        <Palette size={24} />
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed bottom-24 right-6 z-50 w-80 glass-card rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-heading font-semibold text-foreground">
                  Customize Theme
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Light/Dark Mode Toggle */}
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-3">Mode</p>
                <div className="flex gap-2">
                  <button
                    onClick={toggleMode}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl transition-all duration-300 ${
                      mode === "light"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    <Sun size={18} />
                    <span className="font-medium">Light</span>
                  </button>
                  <button
                    onClick={toggleMode}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl transition-all duration-300 ${
                      mode === "dark"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    <Moon size={18} />
                    <span className="font-medium">Dark</span>
                  </button>
                </div>
              </div>

              {/* Color Themes */}
              <div>
                <p className="text-sm text-muted-foreground mb-3">Accent Color</p>
                <div className="flex gap-3 flex-wrap">
                  {(Object.entries(colorThemes) as [ColorTheme, typeof colorThemes.teal][]).map(
                    ([key, theme]) => (
                      <button
                        key={key}
                        onClick={() => setColorTheme(key)}
                        className={`relative w-10 h-10 rounded-full transition-all duration-300 ${
                          colorTheme === key
                            ? "ring-2 ring-offset-2 ring-offset-background ring-foreground scale-110"
                            : "hover:scale-105"
                        }`}
                        style={{ backgroundColor: theme.preview }}
                        aria-label={theme.label}
                        title={theme.label}
                      />
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default ThemeSwitcher;
