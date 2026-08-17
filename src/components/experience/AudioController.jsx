import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";

export default function AudioController({ playing, onToggle }) {
    return (
        <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            onClick={onToggle}
            className="fixed right-4 z-40 w-12 h-12 rounded-full glass flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.2)]"
            style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
            data-testid="music-toggle-button"
            aria-label={playing ? "Mettre la musique en pause" : "Lire la musique"}
        >
            {playing ? (
                <Pause className="w-5 h-5 text-[#E5D3B3]" />
            ) : (
                <Play className="w-5 h-5 text-[#E5D3B3] ml-0.5" />
            )}
        </motion.button>
    );
}
