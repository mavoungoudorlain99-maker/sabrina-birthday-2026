import { motion } from "framer-motion";
import { Music2 } from "lucide-react";
import data from "@/config/birthdayData";

export default function IntroGate({ onEnter }) {
    return (
        <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center px-8 text-center safe-top safe-bottom"
            style={{
                background:
                    "radial-gradient(ellipse at 50% 28%, #171224 0%, #030308 68%)",
            }}
            exit={{ opacity: 0, filter: "blur(14px)", scale: 1.06 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            data-testid="intro-gate"
        >
            <motion.div
                className="absolute w-72 h-72 rounded-full pointer-events-none"
                style={{
                    background:
                        "radial-gradient(circle, rgba(242,196,206,0.14) 0%, rgba(3,3,8,0) 65%)",
                }}
                animate={{ scale: [1, 1.25, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.3, delay: 0.5 }}
                className="relative font-display italic text-2xl md:text-3xl text-[#FDFBF7]/90"
                data-testid="intro-line"
            >
                {data.intro.line1}
            </motion.p>

            <motion.button
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.3, delay: 1.4 }}
                onClick={onEnter}
                className="relative mt-14 rounded-full px-10 py-5 glass font-display text-xl md:text-2xl tracking-wide text-[#FDFBF7]"
                style={{ animation: "glowPulse 3.2s ease-in-out infinite" }}
                whileTap={{ scale: 0.95 }}
                data-testid="enter-button"
            >
                {data.intro.button}
            </motion.button>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 2.4 }}
                className="relative mt-10 flex items-center gap-2 text-xs text-[#D9D2C5]/60 tracking-wide"
                data-testid="intro-hint"
            >
                <Music2 className="w-3.5 h-3.5" />
                {data.intro.hint}
            </motion.p>
        </motion.div>
    );
}
