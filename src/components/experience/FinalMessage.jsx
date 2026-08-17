import { Heart } from "lucide-react";
import data from "@/config/birthdayData";
import { FadeIn } from "./Reveal";

export default function FinalMessage({ onRestart }) {
    return (
        <section
            className="relative min-h-[100svh] flex flex-col items-center justify-center px-6 text-center py-32"
            data-testid="final-section"
        >
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 60% 40% at 50% 60%, rgba(229,211,179,0.08), rgba(3,3,8,0) 70%)",
                }}
            />
            <div className="relative max-w-lg">
                {data.final.lines.map((line, i) => {
                    const isName = i === 2;
                    return (
                        <FadeIn key={i} delay={0.15}>
                            <p
                                className={
                                    isName
                                        ? "mt-10 font-display text-4xl md:text-5xl text-gradient-gold leading-tight"
                                        : "mt-8 text-[#D9D2C5] text-base md:text-lg"
                                }
                                data-testid={`final-line-${i}`}
                            >
                                {line}
                            </p>
                        </FadeIn>
                    );
                })}
                <FadeIn delay={0.3}>
                    <button
                        onClick={onRestart}
                        className="mt-14 inline-flex items-center gap-3 rounded-full px-8 py-4 glass text-[#F2C4CE] tracking-wide transition-colors duration-500 hover:bg-white/10"
                        data-testid="restart-button"
                    >
                        <Heart className="w-5 h-5 fill-[#F2C4CE]" />
                        {data.final.restart}
                    </button>
                </FadeIn>
                <FadeIn delay={0.4}>
                    <p className="mt-16 text-[10px] tracking-[0.3em] uppercase text-[#D9D2C5]/30 safe-bottom">
                        {data.final.footer}
                    </p>
                </FadeIn>
            </div>
        </section>
    );
}
