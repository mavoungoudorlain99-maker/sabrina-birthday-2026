import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import data from "@/config/birthdayData";
import SectionHeading from "./SectionHeading";
import { FadeIn } from "./Reveal";

const CONFETTI_COLORS = ["#D4AF37", "#E5D3B3", "#F2C4CE", "#E8B4B8", "#FDFBF7"];

export default function GiftBox() {
    const [opened, setOpened] = useState(false);

    const open = () => {
        if (opened) return;
        setOpened(true);
        confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: CONFETTI_COLORS,
            scalar: 0.9,
            ticks: 220,
        });
        setTimeout(
            () =>
                confetti({
                    particleCount: 45,
                    angle: 60,
                    spread: 60,
                    origin: { x: 0, y: 0.7 },
                    colors: CONFETTI_COLORS,
                }),
            250
        );
        setTimeout(
            () =>
                confetti({
                    particleCount: 45,
                    angle: 120,
                    spread: 60,
                    origin: { x: 1, y: 0.7 },
                    colors: CONFETTI_COLORS,
                }),
            420
        );
    };

    return (
        <section className="relative py-28 md:py-40 px-6 text-center" data-testid="gift-section">
            <SectionHeading
                kicker={data.gift.kicker}
                title={data.gift.teaser}
                testid="gift-title"
            />
            <FadeIn className="relative flex flex-col items-center">
                <motion.button
                    onClick={open}
                    className="relative w-44 h-48 focus:outline-none"
                    whileTap={!opened ? { scale: 0.94 } : undefined}
                    data-testid="gift-box"
                    aria-label="Ouvrir le cadeau"
                >
                    <AnimatePresence>
                        {opened && (
                            <motion.div
                                initial={{ opacity: 0, scaleY: 0 }}
                                animate={{ opacity: 1, scaleY: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.9 }}
                                className="absolute left-1/2 -translate-x-1/2 bottom-20 w-24 h-64 origin-bottom pointer-events-none"
                                style={{
                                    background:
                                        "linear-gradient(to top, rgba(229,211,179,0.5), rgba(242,196,206,0.12) 60%, transparent)",
                                    filter: "blur(10px)",
                                }}
                            />
                        )}
                    </AnimatePresence>

                    {/* body */}
                    <div
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-36 h-28 rounded-2xl border border-white/15 shadow-[0_0_50px_rgba(242,196,206,0.25)]"
                        style={{ background: "linear-gradient(145deg, #3d2030, #241226)" }}
                    />
                    <div
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-28"
                        style={{ background: "linear-gradient(to bottom, #E5D3B3, #D4AF37)" }}
                    />

                    {/* lid */}
                    <motion.div
                        className="absolute bottom-[6.7rem] left-1/2 -translate-x-1/2"
                        animate={opened ? { y: -85, rotate: -18, opacity: 0 } : {}}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div
                            className="w-40 h-10 rounded-xl border border-white/20 relative"
                            style={{
                                background: "linear-gradient(145deg, #55304a, #2c1630)",
                                animation: opened ? "none" : "floaty 3.5s ease-in-out infinite",
                            }}
                        >
                            <div
                                className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-4"
                                style={{ background: "linear-gradient(to bottom, #E5D3B3, #D4AF37)" }}
                            />
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex">
                                <div className="w-5 h-4 rounded-full border-2 border-[#E5D3B3] -rotate-12" />
                                <div className="w-5 h-4 rounded-full border-2 border-[#E5D3B3] rotate-12 -ml-1.5" />
                            </div>
                        </div>
                    </motion.div>
                </motion.button>

                {!opened && (
                    <p className="mt-8 text-sm text-[#D9D2C5]/80 tracking-wide" data-testid="gift-hint">
                        {data.gift.hint}
                    </p>
                )}

                <AnimatePresence>
                    {opened && (
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: 0.7, duration: 1 }}
                            className="mt-10 max-w-md glass rounded-[2rem] px-7 py-8 shadow-[0_0_60px_rgba(212,175,55,0.12)]"
                            data-testid="gift-message"
                        >
                            <p className="font-display italic text-xl md:text-2xl leading-relaxed text-[#FDFBF7]">
                                {data.gift.revealed}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </FadeIn>
        </section>
    );
}
