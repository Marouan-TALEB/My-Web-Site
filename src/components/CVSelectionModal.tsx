import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Download, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface CVSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CVSelectionModal = ({ isOpen, onClose }: CVSelectionModalProps) => {
    const { t } = useLanguage();

    if (!isOpen) return null;

    return createPortal(
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />

                {/* Modal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative w-full max-w-lg bg-card/90 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden"
                >
                    {/* Decorative Elements */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-blue-400 to-primary" />
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
                    <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-white/5"
                    >
                        <X size={20} />
                    </button>

                    {/* Header */}
                    <div className="text-center mb-8 relative z-10">
                        <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                            <Download size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-foreground mb-2">Download CV</h2>
                        <p className="text-muted-foreground">Select your preferred language version</p>
                    </div>

                    {/* Options */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                        {/* English Option */}
                        <a
                            href="/cv_marouan_en.pdf"
                            download="Marouan_Taleb_CV_EN.pdf"
                            onClick={onClose}
                            className="group relative p-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 flex flex-col items-center text-center"
                        >
                            <div className="w-12 h-12 mb-3 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform duration-300">
                                <span className="font-bold text-lg">EN</span>
                            </div>
                            <h3 className="font-semibold text-foreground mb-1">English Version</h3>
                            <p className="text-xs text-muted-foreground mb-3">Professional Resume in English</p>
                            <div className="mt-auto flex items-center gap-2 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                                <span>Download PDF</span>
                                <FileText size={14} />
                            </div>
                        </a>

                        {/* French Option */}
                        <a
                            href="/cv_marouan_fr.pdf"
                            download="Marouan_Taleb_CV_FR.pdf"
                            onClick={onClose}
                            className="group relative p-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10 flex flex-col items-center text-center"
                        >
                            <div className="w-12 h-12 mb-3 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform duration-300">
                                <span className="font-bold text-lg">FR</span>
                            </div>
                            <h3 className="font-semibold text-foreground mb-1">Version Française</h3>
                            <p className="text-xs text-muted-foreground mb-3">CV Professionnel en Français</p>
                            <div className="mt-auto flex items-center gap-2 text-xs font-medium text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                                <span>Télécharger PDF</span>
                                <FileText size={14} />
                            </div>
                        </a>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>,
        document.body
    );
};

export default CVSelectionModal;
