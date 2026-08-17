import { Heart, MessagesSquare, Sparkles, Star } from "lucide-react";
import data from "@/config/birthdayData";
import { FadeIn } from "./Reveal";
import SectionHeading from "./SectionHeading";

const ICONS = [Sparkles, MessagesSquare, Heart, Star];

export default function Timeline() {
    return (
        <section className="relative py-28 md:py-40" data-testid="timeline-section">
            <SectionHeading
                kicker={data.timeline.kicker}
                title={data.timeline.title}
                testid="timeline-title"
            />
            <div className="relative max-w-md mx-auto px-8">
                <div className="absolute left-[2.35rem] top-2 bottom-2 w-px bg-gradient-to-b from-[#D4AF37]/50 via-[#F2C4CE]/30 to-transparent" />
                {data.timeline.steps.map((s, i) => {
                    const Icon = ICONS[i % ICONS.length];
                    return (
                        <FadeIn
                            key={i}
                            delay={i * 0.08}
                            className="relative flex gap-5 items-start pb-12 last:pb-0"
                        >
                            <div className="relative z-10 shrink-0 w-11 h-11 rounded-full glass flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                                <Icon className="w-5 h-5 text-[#E5D3B3]" />
                            </div>
                            <div data-testid={`timeline-step-${i}`}>
                                <h3 className="font-display text-xl text-[#FDFBF7]">{s.title}</h3>
                                <p className="mt-2 text-sm text-[#D9D2C5] leading-relaxed">{s.text}</p>
                            </div>
                        </FadeIn>
                    );
                })}
            </div>
        </section>
    );
}
