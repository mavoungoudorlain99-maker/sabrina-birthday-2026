import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import data from "@/config/birthdayData";
import SectionHeading from "./SectionHeading";
import { FadeIn } from "./Reveal";

export default function PhotoGallery() {
    const [open, setOpen] = useState(null);
    const total = data.photos.length;
    const close = () => setOpen(null);
    const prev = () => setOpen((o) => (o + total - 1) % total);
    const next = () => setOpen((o) => (o + 1) % total);

    return (
        <section className="relative py-28 md:py-40 overflow-hidden" data-testid="gallery-section">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(242,196,206,0.07), rgba(3,3,8,0) 70%)",
                }}
            />
            <SectionHeading
                kicker={data.gallery.kicker}
                title={data.gallery.title}
                testid="gallery-title"
            />
            <FadeIn>
                <div
                    className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-8 pb-4 no-scrollbar"
                    data-testid="gallery-scroll"
                >
                    {data.photos.map((p, i) => (
                        <motion.button
                            key={p.src}
                            onClick={() => setOpen(i)}
                            whileTap={{ scale: 0.96 }}
                            className="snap-center shrink-0 w-[72vw] max-w-[280px] text-left"
                            style={{ rotate: i % 2 ? "1.5deg" : "-1.5deg" }}
                            data-testid={`gallery-photo-${i}`}
                        >
                            <div className="glass rounded-[1.6rem] p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                                <motion.img
                                    layoutId={`photo-${i}`}
                                    src={p.src}
                                    alt={`Souvenir ${i + 1}`}
                                    loading="lazy"
                                    className="w-full aspect-[3/4] object-cover rounded-[1.2rem]"
                                />
                            </div>
                            <p className="mt-4 px-1 font-display italic text-[15px] text-[#D9D2C5] leading-snug">
                                {p.caption}
                            </p>
                        </motion.button>
                    ))}
                </div>
            </FadeIn>

            <AnimatePresence>
                {open !== null && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-5"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={close}
                        data-testid="lightbox"
                    >
                        <button
                            className="absolute top-5 right-5 z-10 w-11 h-11 glass rounded-full flex items-center justify-center"
                            style={{ marginTop: "env(safe-area-inset-top)" }}
                            onClick={close}
                            data-testid="lightbox-close"
                            aria-label="Fermer"
                        >
                            <X className="w-5 h-5 text-[#FDFBF7]" />
                        </button>
                        <button
                            className="absolute left-3 z-10 w-11 h-11 glass rounded-full flex items-center justify-center"
                            onClick={(e) => {
                                e.stopPropagation();
                                prev();
                            }}
                            data-testid="lightbox-prev"
                            aria-label="Photo précédente"
                        >
                            <ChevronLeft className="w-5 h-5 text-[#FDFBF7]" />
                        </button>
                        <button
                            className="absolute right-3 z-10 w-11 h-11 glass rounded-full flex items-center justify-center"
                            onClick={(e) => {
                                e.stopPropagation();
                                next();
                            }}
                            data-testid="lightbox-next"
                            aria-label="Photo suivante"
                        >
                            <ChevronRight className="w-5 h-5 text-[#FDFBF7]" />
                        </button>
                        <div className="max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
                            <motion.img
                                key={open}
                                layoutId={`photo-${open}`}
                                src={data.photos[open].src}
                                alt={`Souvenir ${open + 1} en grand`}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.6}
                                onDragEnd={(e, info) => {
                                    if (info.offset.x < -60) next();
                                    else if (info.offset.x > 60) prev();
                                }}
                                className="w-full max-h-[68vh] object-contain rounded-2xl"
                                data-testid="lightbox-image"
                            />
                            <motion.p
                                key={`caption-${open}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="mt-5 text-center font-display italic text-lg text-[#D9D2C5]"
                                data-testid="lightbox-caption"
                            >
                                {data.photos[open].caption}
                            </motion.p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
