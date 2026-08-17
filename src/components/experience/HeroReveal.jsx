import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import data from "@/config/birthdayData";
import Countdown from "./Countdown";

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 1.0, delayChildren: 0.5 } },
};
const item = {
    hidden: { opacity: 0, y: 26, filter: "blur(10px)" },
    show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] },
    },
};

export default function HeroReveal() {
    return (
        <section
            className="relative min-h-[100svh] flex flex-col items-center justify-center px-6 text-center safe-top"
            data-testid="hero-section"
        >
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 70% 45% at 50% 38%, rgba(242,196,206,0.13) 0%, rgba(26,17,38,0.35) 45%, rgba(3,3,8,0) 75%)",
                }}
            />
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="relative"
            >
                <motion.p variants={item} className="text-[#D9D2C5] text-base md:text-lg">
                    {data.reveal.line1}
                </motion.p>
                <motion.p variants={item} className="mt-4 text-[#D9D2C5] text-base md:text-lg">
                    {data.reveal.line2}
                </motion.p>

                <motion.div variants={item} className="relative mt-10">
                    {[...Array(8)].map((_, i) => (
                        <span
                            key={i}
                            className="absolute w-1.5 h-1.5 rounded-full bg-[#D4AF37]"
                            style={{
                                top: `${(i * 37) % 100}%`,
                                left: `${(i * 53) % 100}%`,
                                boxShadow: "0 0 10px 2px rgba(212,175,55,0.7)",
                                animation: `twinkle ${2 + (i % 3)}s ease-in-out ${i * 0.35}s infinite`,
                            }}
                            aria-hidden="true"
                        />
                    ))}
                    <h1
                        className="font-display font-semibold text-gradient-gold text-[19vw] md:text-[8.5rem] leading-[0.95] tracking-[0.06em] drop-shadow-[0_0_35px_rgba(242,196,206,0.35)]"
                        data-testid="hero-name"
                    >
                        {data.name.toUpperCase()}
                    </h1>
                </motion.div>

                <motion.p
                    variants={item}
                    className="mt-8 font-display italic text-2xl md:text-3xl text-[#FDFBF7]"
                    data-testid="hero-birthday"
                >
                    {data.reveal.birthday}
                </motion.p>

                <motion.div variants={item} className="mt-12">
                    <Countdown />
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 6, duration: 1.5 }}
                className="absolute bottom-8"
                style={{
                    animation: "scrollHint 2.4s ease-in-out infinite",
                    marginBottom: "env(safe-area-inset-bottom)",
                }}
                data-testid="scroll-hint"
            >
                <ChevronDown className="w-6 h-6 text-[#E5D3B3]/70" />
            </motion.div>
        </section>
    );
}
