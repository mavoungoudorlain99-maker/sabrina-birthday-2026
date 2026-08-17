import data from "@/config/birthdayData";
import { FadeIn } from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function PersonalLetter() {
    return (
        <section className="relative py-28 md:py-40 px-6" data-testid="letter-section">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 55% 35% at 50% 30%, rgba(26,17,38,0.6), rgba(3,3,8,0) 75%)",
                }}
            />
            <div className="relative max-w-xl mx-auto">
                <SectionHeading
                    kicker={data.letter.kicker}
                    title={data.letter.title}
                    testid="letter-title"
                />
                <FadeIn className="glass rounded-[2rem] p-7 md:p-10 shadow-[0_0_60px_rgba(242,196,206,0.08)]">
                    <div data-testid="letter-card">
                        {data.letter.paragraphs.map((p, i) => (
                            <FadeIn key={i} delay={0.04}>
                                <p
                                    className={`text-[#D9D2C5] leading-relaxed text-[15px] md:text-base ${
                                        i ? "mt-6" : ""
                                    } ${i === 0 ? "dropcap" : ""}`}
                                >
                                    {p}
                                </p>
                            </FadeIn>
                        ))}
                        <FadeIn delay={0.1}>
                            <p
                                className="mt-10 font-display italic text-xl md:text-2xl text-gradient-gold text-center leading-snug"
                                data-testid="letter-signature"
                            >
                                {data.letter.signature}
                            </p>
                        </FadeIn>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
