import { FadeIn } from "./Reveal";

export default function SectionHeading({ kicker, title, testid }) {
    return (
        <FadeIn className="text-center mb-14 px-6">
            {kicker && (
                <p className="text-[11px] tracking-[0.4em] uppercase text-[#E5D3B3]/80">
                    {kicker}
                </p>
            )}
            <h2
                className="mt-3 font-display text-3xl md:text-4xl text-[#FDFBF7]"
                data-testid={testid}
            >
                {title}
            </h2>
            <div className="mx-auto mt-5 h-px w-16 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
        </FadeIn>
    );
}
