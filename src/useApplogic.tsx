import {
  useRef,
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 1. CONSTANTS & DATA
// ==========================================
export const WEDDING_DATE = "2026-11-28T17:00:00";

export const SCHEDULE_EVENTS = [
  { time: "5 PM", event: "Guest Arrival" },
  { time: "6 PM", event: "Nikkah Ceremony" },
  { time: "7 PM", event: "Mocktail Hour" },
  { time: "8 PM", event: "Dinner" },
  { time: "9 PM", event: "Dance" },
];

export const LOCATION_DETAILS = {
  name: "Islamic Center of Melville",
  address1: "118 Old East Neck Road Melville,",
  address2: "NY 11747",
};

// ==========================================
// 2. MAIN LOGIC HOOK
// ==========================================
export function useAppLogic() {
  // Video and Content Refs
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // App State
  const [isPlaying, setIsPlaying] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0 });

  // GSAP Animation Refs
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const bismillahRef = useRef<HTMLParagraphElement>(null);
  const twoSoulsRef = useRef<HTMLDivElement>(null);
  const countdownRef = useRef<HTMLDivElement>(null);
  const scheduleRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const timelineItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const timelineDotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const locationRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const rsvpButtonRef = useRef<HTMLButtonElement>(null);

  const triggersSetupRef = useRef(false);
  const scrollTriggersRef = useRef<ScrollTrigger[]>([]);
  const continuousAnimationsRef = useRef<gsap.core.Tween[]>([]);

  // --- INTERACTION LOGIC ---
  const handleTap = () => {
    if (videoRef.current && !isPlaying) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  // --- COUNTDOWN LOGIC ---
  useEffect(() => {
    const targetDate = new Date(WEDDING_DATE).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = Math.max(0, targetDate - now);

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      });
    };

    updateTimer(); // Initial calculation
    const interval = setInterval(updateTimer, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  // --- VIDEO HANDOFF LOGIC ---
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (!video.duration || isNaN(video.duration)) return;
      const progress = video.currentTime / video.duration;

      if (progress >= 0.9 && !showContent) {
        setShowContent(true);
        setTimeout(() => video.pause(), 400);

        const tl = gsap.timeline();
        tl.to(
          video,
          { opacity: 0.3, scale: 1.08, duration: 1, ease: "power2.inOut" },
          0,
        );
        tl.to(
          contentRef.current,
          { opacity: 1, duration: 0.9, ease: "power3.out" },
          0.2,
        );
        tl.fromTo(
          heroTitleRef.current,
          { opacity: 0, y: 40, filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "power3.out",
          },
          0.5,
        );
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => video.removeEventListener("timeupdate", handleTimeUpdate);
  }, [showContent]);

  // --- GSAP SETUP LOGIC ---
  useLayoutEffect(() => {
    if (!showContent || !contentRef.current || triggersSetupRef.current) return;

    const timer = setTimeout(() => {
      setupScrollAnimations();
      setupContinuousAnimations();
      triggersSetupRef.current = true;
      ScrollTrigger.refresh();
    }, 1400);

    return () => clearTimeout(timer);
  }, [showContent]);

  useEffect(() => {
    return () => {
      scrollTriggersRef.current.forEach((st) => st.kill());
      continuousAnimationsRef.current.forEach((tween) => tween.kill());
      scrollTriggersRef.current = [];
      continuousAnimationsRef.current = [];
    };
  }, []);

  const setupScrollAnimations = useCallback(() => {
    const scroller = contentRef.current;
    if (!scroller) return;
    const st: ScrollTrigger[] = [];

    if (bismillahRef.current) {
      st.push(
        ScrollTrigger.create({
          trigger: bismillahRef.current,
          scroller,
          start: "top 85%",
          onEnter: () =>
            gsap.fromTo(
              bismillahRef.current,
              { opacity: 0, y: 30, scale: 0.92 },
              { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" },
            ),
          once: true,
        }),
      );
    }

    if (twoSoulsRef.current) {
      const lines = twoSoulsRef.current.querySelectorAll("p");
      st.push(
        ScrollTrigger.create({
          trigger: twoSoulsRef.current,
          scroller,
          start: "top 80%",
          onEnter: () =>
            gsap.fromTo(
              lines,
              { opacity: 0, y: 24, rotationX: -15 },
              {
                opacity: 1,
                y: 0,
                rotationX: 0,
                duration: 0.7,
                stagger: 0.2,
                ease: "back.out(1.4)",
              },
            ),
          once: true,
        }),
      );
    }

    if (countdownRef.current) {
      st.push(
        ScrollTrigger.create({
          trigger: countdownRef.current,
          scroller,
          start: "top 80%",
          onEnter: () => {
            const title = countdownRef.current?.querySelector("h2");
            if (title)
              gsap.fromTo(
                title,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
              );

            const blocks = countdownRef.current?.querySelectorAll(
              ".flex-col.items-center",
            );
            if (blocks)
              gsap.fromTo(
                blocks,
                { opacity: 0, y: 30, scale: 0.8 },
                {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.6,
                  stagger: 0.15,
                  ease: "back.out(1.6)",
                  delay: 0.3,
                },
              );
          },
          once: true,
        }),
      );
    }

    if (scheduleRef.current && timelineLineRef.current) {
      st.push(
        ScrollTrigger.create({
          trigger: scheduleRef.current,
          scroller,
          start: "top 75%",
          end: "bottom 30%",
          onEnter: () =>
            gsap.fromTo(
              timelineLineRef.current,
              { scaleY: 0 },
              {
                scaleY: 1,
                duration: 1.4,
                ease: "power3.inOut",
                transformOrigin: "top center",
              },
            ),
          once: true,
        }),
      );

      const items = timelineItemsRef.current.filter(
        Boolean,
      ) as HTMLDivElement[];
      const dots = timelineDotsRef.current.filter(Boolean) as HTMLDivElement[];

      if (items.length > 0) {
        st.push(
          ScrollTrigger.create({
            trigger: scheduleRef.current,
            scroller,
            start: "top 72%",
            onEnter: () => {
              gsap.fromTo(
                dots,
                { scale: 0, opacity: 0 },
                {
                  scale: 1,
                  opacity: 1,
                  duration: 0.4,
                  stagger: 0.25,
                  ease: "back.out(2)",
                  delay: 0.3,
                },
              );
              items.forEach((item, i) => {
                const isLeft = i % 2 === 0;
                gsap.fromTo(
                  item,
                  { opacity: 0, x: isLeft ? -40 : 40 },
                  {
                    opacity: 1,
                    x: 0,
                    duration: 0.6,
                    delay: 0.3 + i * 0.25,
                    ease: "power2.out",
                  },
                );
              });
            },
            once: true,
          }),
        );
      }
    }

    if (locationRef.current) {
      st.push(
        ScrollTrigger.create({
          trigger: locationRef.current,
          scroller,
          start: "top 82%",
          onEnter: () => {
            const children = locationRef.current?.children;
            if (children)
              gsap.fromTo(
                children,
                { opacity: 0, y: 30 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.7,
                  stagger: 0.15,
                  ease: "power2.out",
                },
              );
            const map = locationRef.current?.querySelector(".map-placeholder");
            if (map)
              gsap.fromTo(
                map,
                { opacity: 0, scale: 0.9, y: 20 },
                {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  duration: 0.8,
                  ease: "power3.out",
                  delay: 0.5,
                },
              );
          },
          once: true,
        }),
      );
    }

    if (detailsRef.current) {
      st.push(
        ScrollTrigger.create({
          trigger: detailsRef.current,
          scroller,
          start: "top 80%",
          onEnter: () => {
            const children =
              detailsRef.current?.querySelectorAll(":scope > div");
            if (children)
              gsap.fromTo(
                children,
                { opacity: 0, y: 25 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.65,
                  stagger: 0.2,
                  ease: "power2.out",
                },
              );
            if (rsvpButtonRef.current)
              gsap.fromTo(
                rsvpButtonRef.current,
                { opacity: 0, scale: 0, rotation: -30 },
                {
                  opacity: 1,
                  scale: 1,
                  rotation: 0,
                  duration: 0.9,
                  delay: 0.8,
                  ease: "elastic.out(1, 0.6)",
                },
              );
          },
          once: true,
        }),
      );
    }

    scrollTriggersRef.current = st;
  }, []);

  const setupContinuousAnimations = useCallback(() => {
    const dots = timelineDotsRef.current.filter(Boolean) as HTMLDivElement[];
    dots.forEach((dot, i) => {
      continuousAnimationsRef.current.push(
        gsap.to(dot, {
          scale: 1.6,
          opacity: 0.5,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.3,
        }),
      );
    });

    if (rsvpButtonRef.current) {
      continuousAnimationsRef.current.push(
        gsap.to(rsvpButtonRef.current, {
          scale: 1.08,
          boxShadow: "0 0 30px rgba(114, 47, 55, 0.5)",
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.5,
        }),
      );
    }

    if (heroTitleRef.current) {
      continuousAnimationsRef.current.push(
        gsap.to(heroTitleRef.current, {
          y: -8,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        }),
      );
    }
  }, []);

  return {
    videoRef,
    contentRef,
    isPlaying,
    showContent,
    days: timeLeft.days,
    hours: timeLeft.hours,
    mins: timeLeft.mins,
    heroTitleRef,
    bismillahRef,
    twoSoulsRef,
    countdownRef,
    scheduleRef,
    timelineLineRef,
    timelineItemsRef,
    timelineDotsRef,
    locationRef,
    detailsRef,
    rsvpButtonRef,
    handleTap,
  };
}
