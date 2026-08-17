import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import "@/App.css";
import data from "@/config/birthdayData";
import StarfieldCanvas from "@/components/experience/StarfieldCanvas";
import TouchHearts from "@/components/experience/TouchHearts";
import IntroGate from "@/components/experience/IntroGate";
import AudioController from "@/components/experience/AudioController";
import HeroReveal from "@/components/experience/HeroReveal";
import PersonalLetter from "@/components/experience/PersonalLetter";
import InteractiveStars from "@/components/experience/InteractiveStars";
import PhotoGallery from "@/components/experience/PhotoGallery";
import GiftBox from "@/components/experience/GiftBox";
import Timeline from "@/components/experience/Timeline";
import WishCards from "@/components/experience/WishCards";
import MakeAWish from "@/components/experience/MakeAWish";
import FinalMessage from "@/components/experience/FinalMessage";

export default function App() {
    const [entered, setEntered] = useState(false);
    const [playing, setPlaying] = useState(false);
    const audioRef = useRef(null);
    const lenisRef = useRef(null);

    useEffect(() => {
        const audio = new Audio(data.music);
        audio.loop = true;
        audio.preload = "auto";
        audioRef.current = audio;
        return () => {
            audio.pause();
            audioRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const lenis = new Lenis({ duration: 1.4, smoothWheel: true });
        lenisRef.current = lenis;
        let raf;
        const loop = (t) => {
            lenis.raf(t);
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    const enter = useCallback(() => {
        setEntered(true);
        audioRef.current
            ?.play()
            .then(() => setPlaying(true))
            .catch(() => setPlaying(false));
    }, []);

    const toggleMusic = useCallback(() => {
        const audio = audioRef.current;
        if (!audio) return;
        if (audio.paused) {
            audio.play().then(() => setPlaying(true)).catch(() => {});
        } else {
            audio.pause();
            setPlaying(false);
        }
    }, []);

    const restart = useCallback(() => {
        if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 2.2 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

    return (
        <div
            className="App relative min-h-screen overflow-x-hidden bg-[#030308] text-[#FDFBF7]"
            data-testid="app-root"
        >
            <StarfieldCanvas />
            <div className="grain" aria-hidden="true" />


            {!entered && <IntroGate key="gate" onEnter={enter} />}


            {entered && (
                <>
                    <TouchHearts />
                    <AudioController playing={playing} onToggle={toggleMusic} />
                    <main className="relative z-10">
                        <HeroReveal />
                        <PersonalLetter />
                        <InteractiveStars />
                        <PhotoGallery />
                        <GiftBox />
                        <Timeline />
                        <WishCards />
                        <MakeAWish />
                        <FinalMessage onRestart={restart} />
                    </main>
                </>
            )}
        </div>
    );
}
