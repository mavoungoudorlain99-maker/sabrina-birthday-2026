import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import data from "@/config/birthdayData";
import SectionHeading from "./SectionHeading";

const POSITIONS = [
    { top: "10%", left: "16%" },
    { top: "20%", left: "72%" },
    { top: "40%", left: "40%" },
    { top: "55%", left: "76%" },
    { top: "68%", left: "14%" },
    { top: "78%", left: "52%" },
];

export default function InteractiveStars() {
    const [active, setActive] = useState(null);

    return (
        <section className="relative py-28 md:py-40" data-testid="stars-section">
            <SectionHeading
                kicker={data.stars.kicker}
                title={data.stars.title}
                testid="stars-title"
            />
            <div className="relative h-[62vh] max-h-[540px] max-w-xl mx-auto">
                {data.stars.messages.map((msg, i) => (
                    <motion.button
                        key={i}
                        onClick={() => setActive(i)}
                        className="absolute p-3 -translate-x-1/2 -translate-y-1/2"
                        style={{ top: POSITIONS[i % POSITIONS.length].top, left: POSITIONS[i % POSITIONS.length].left }}
                        whileTap={{ scale: 0.85 }}
                        data-testid={`star-button-${i}`}
                        aria-label={`étoile ${i + 1}`}
                    >
                        <Star
                            className={`w-6 h-6 transition-colors duration-500 ${
                                active === i
                                    ? "text-[#D4AF37] fill-[#D4AF37] drop-shadow-[0_0_12px_rgba(212,175,55,0.9)]"
                                    : "text-[#E5D3B3]/70 fill-[#E5D3B3]/20"
                            }`}
                            style={{
                                animation: `twinkle ${2.4 + i * 0.4}s ease-in-out ${i * 0.5}s infinite`,
                            }}
                        />
                    </motion.button>
                ))}

                <AnimatePresence mode="wait">
                    {active !== null && (
                        <div
                            key={`wrap-${active}`}
                            className="absolute bottom-2 left-0 right-0 flex justify-center pointer-events-none"
                        >
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, y: 14, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                                transition={{ duration: 0.5 }}
                                className="w-[86%] max-w-md glass rounded-2xl px-6 py-4 text-center shadow-[0_0_40px_rgba(212,175,55,0.12)]"
                                data-testid="star-message"
                            >
                                <p className="font-display italic text-lg text-[#FDFBF7] leading-snug">
                                    {data.stars.messages[active]}
                                </p>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
