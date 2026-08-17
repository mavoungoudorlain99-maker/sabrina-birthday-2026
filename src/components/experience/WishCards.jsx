import { useState } from "react";
import { motion } from "framer-motion";
import { Flower2, Heart, Sparkles } from "lucide-react";
import data from "@/config/birthdayData";
import SectionHeading from "./SectionHeading";
import { FadeIn } from "./Reveal";

const ICONS = [Sparkles, Flower2, Heart];

export default function WishCards() {
    const [flipped, setFlipped] = useState({});

    return (
        <section className="relative py-28 md:py-40 px-6" data-testid="wishes-section">
            <SectionHeading
                kicker={data.wishes.kicker}
                title={data.wishes.title}
                testid="wishes-title"
            />
            <div className="max-w-md mx-auto space-y-5">
                {data.wishes.cards.map((c, i) => {
                    const Icon = ICONS[i % ICONS.length];
                    const isFlipped = !!flipped[i];
                    return (
                        <FadeIn key={i} delay={i * 0.1}>
                            <motion.button
                                onClick={() => setFlipped((f) => ({ ...f, [i]: !f[i] }))}
                                className="relative block w-full h-32 [perspective:1200px] text-left"
                                whileTap={{ scale: 0.98 }}
                                data-testid={`wish-card-${i}`}
                            >
                                <motion.div
                                    className="absolute inset-0 [transform-style:preserve-3d]"
                                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <div className="absolute inset-0 glass rounded-3xl flex items-center gap-5 px-7 [backface-visibility:hidden]">
                                        <div
                                            className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                                            style={{
                                                background:
                                                    "linear-gradient(145deg, rgba(212,175,55,0.25), rgba(242,196,206,0.15))",
                                            }}
                                        >
                                            <Icon className="w-6 h-6 text-[#E5D3B3]" />
                                        </div>
                                        <p className="font-display text-xl text-[#FDFBF7]">{c.title}</p>
                                        <span className="ml-auto text-[10px] tracking-[0.25em] uppercase text-[#D9D2C5]/50 shrink-0">
                                            toucher
                                        </span>
                                    </div>
                                    <div
                                        className="absolute inset-0 rounded-3xl flex items-center px-7 [backface-visibility:hidden] [transform:rotateY(180deg)] border border-[#D4AF37]/25"
                                        style={{
                                            background:
                                                "linear-gradient(145deg, rgba(242,196,206,0.13), rgba(212,175,55,0.09))",
                                            backdropFilter: "blur(20px)",
                                            WebkitBackdropFilter: "blur(20px)",
                                        }}
                                    >
                                        <p className="text-sm md:text-[15px] text-[#FDFBF7] leading-relaxed">
                                            {c.text}
                                        </p>
                                    </div>
                                </motion.div>
                            </motion.button>
                        </FadeIn>
                    );
                })}
            </div>
        </section>
    );
}
