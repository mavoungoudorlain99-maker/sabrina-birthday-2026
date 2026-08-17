import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import data from "@/config/birthdayData";
import SectionHeading from "./SectionHeading";
import { FadeIn } from "./Reveal";

export default function MakeAWish() {
    const [wished, setWished] = useState(false);

    return (
        <section
            className="relative py-32 md:py-48 px-6 text-center overflow-hidden"
            data-testid="wish-section"
        >
            <AnimatePresence>
                {wished && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.55, 0.35] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 4, times: [0, 0.3, 1] }}
                        className="absolute inset-0 bg-black pointer-events-none"
                    />
                )}
            </AnimatePresence>

            <div className="relative">
                <SectionHeading
                    kicker={data.wish.kicker}
                    title={data.wish.prompt}
                    testid="wish-title"
                />
                <FadeIn>
                    <p className="text-sm text-[#D9D2C5]/70 -mt-6 mb-4" data-testid="wish-hint">
                        {data.wish.hint}
                    </p>
                </FadeIn>

                <div className="relative flex flex-col items-center">
                    <motion.button
                        onClick={() => setWished(true)}
                        className="relative p-10"
                        whileTap={{ scale: 0.9 }}
                        data-testid="wish-star-button"
                        aria-label="Faire un vœu"
                    >
                        <motion.div
                            className="absolute inset-0 rounded-full"
                            animate={
                                wished
                                    ? { scale: [1, 1.9], opacity: [0.5, 0] }
                                    : { scale: [1, 1.35, 1], opacity: [0.35, 0.15, 0.35] }
                            }
                            transition={
                                wished
                                    ? { duration: 1.4 }
                                    : { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
                            }
                            style={{
                                background:
                                    "radial-gradient(circle, rgba(212,175,55,0.5), transparent 65%)",
                            }}
                        />
                        <motion.div
                            animate={wished ? { scale: [1, 1.55, 1.22], rotate: [0, 18, 0] } : {}}
                            transition={{ duration: 1.6, ease: "easeOut" }}
                        >
                            <Star
                                className="w-24 h-24 text-[#E5D3B3] fill-[#D4AF37]"
                                style={{
                                    filter: wished
                                        ? "drop-shadow(0 0 42px rgba(212,175,55,0.95))"
                                        : "drop-shadow(0 0 18px rgba(212,175,55,0.5))",
                                    transition: "filter 1s",
                                }}
                            />
                        </motion.div>
                    </motion.button>

                    {wished &&
                        [0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                className="fixed pointer-events-none z-30 h-[2px] w-40 rounded-full"
                                style={{
                                    top: `${16 + i * 18}%`,
                                    background:
                                        "linear-gradient(to right, rgba(253,251,247,0.95), transparent)",
                                }}
                                initial={{ x: "-30vw", opacity: 0 }}
                                animate={{ x: "120vw", opacity: [0, 1, 1, 0] }}
                                transition={{ duration: 1.6, delay: 0.4 + i * 0.5, ease: "easeIn" }}
                            />
                        ))}

                    <AnimatePresence>
                        {wished && (
                            <motion.p
                                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                transition={{ delay: 1.8, duration: 1.2 }}
                                className="mt-10 font-display italic text-2xl md:text-3xl text-gradient-gold"
                                data-testid="wish-result"
                            >
                                {data.wish.result}
                            </motion.p>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
