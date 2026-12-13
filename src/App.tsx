import { useAppLogic } from "../src/useApplogic";

export default function App() {
  const {
    videoRef,
    contentRef,
    isPlaying,
    showContent,
    days,
    hours,
    mins,
    heroTitleRef,
    bismillahRef,
    twoSoulsRef,
    countdownRef,
    scheduleRef,
    timelineItemsRef,
    locationRef,
    handleTap,
  } = useAppLogic();

  return (
    <main
      className="relative w-screen h-screen bg-[#1A1816] overflow-hidden flex justify-center"
      onClick={handleTap}
    >
      {/* ==========================================
          THE CINEMATIC VIDEO & PLAY BUTTON
          ========================================== */}
      <video
        ref={videoRef}
        src="/video.mp4"
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover z-10 opacity-60"
        style={{ willChange: "transform, opacity" }}
      />

      <div
        className={`absolute inset-0 z-20 flex items-center justify-center transition-opacity duration-700 ${isPlaying ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-2 border-white/60 animate-ping absolute inset-0 m-auto" />
            <div className="w-16 h-16 rounded-full border border-white/40 absolute inset-0 m-auto animate-pulse" />
            <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          <p className="text-white/80 text-sm tracking-[0.3em] uppercase font-sans">
            Tap to Open
          </p>
        </div>
      </div>

      {/* ==========================================
          THE SCROLLABLE FULL-SCREEN INVITATION
          ========================================== */}
      <div
        ref={contentRef}
        className="absolute inset-0 z-30 opacity-0 overflow-y-auto overflow-x-hidden w-full h-full scroll-smooth"
        style={{
          pointerEvents: showContent ? "auto" : "none",
          backgroundImage: "url('/paper-texture.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="w-full flex justify-center pb-20">
          <div className="relative w-full max-w-[430px] flex flex-col items-center text-center">
            {/* --- PART 1: MODULAR HERO SECTION --- */}
            {/* CHANGED: Added justify-between and py-12 for proper spacing on all screens */}
            <section className="relative w-full min-h-[100dvh] flex flex-col items-center justify-between py-12">
              {/* 1. Corner Flowers (Kept Absolute as they are decorative) */}
              <img
                src="/flower-tl.png"
                alt=""
                className="absolute top-0 left-0 w-40 md:w-48 opacity-85 mix-blend-multiply pointer-events-none z-10 drop-shadow-[0_12px_15px_rgba(74,55,40,0.25)]"
              />
              <img
                src="/flower-tr.png"
                alt=""
                className="absolute top-0 right-0 w-40 md:w-48 opacity-85 mix-blend-multiply pointer-events-none z-10 drop-shadow-[0_12px_15px_rgba(74,55,40,0.25)]"
              />
              <img
                src="/flower-bl.png"
                alt=""
                className="absolute bottom-0 left-0 w-52 md:w-60 opacity-85 mix-blend-multiply pointer-events-none z-10 drop-shadow-[0_12px_15px_rgba(74,55,40,0.25)]"
              />
              <img
                src="/flower-br.png"
                alt=""
                className="absolute bottom-0 right-0 w-40 md:w-48 opacity-85 mix-blend-multiply pointer-events-none z-10 drop-shadow-[0_12px_15px_rgba(74,55,40,0.25)]"
              />

              {/* 2. Centered Monogram */}
              {/* CHANGED: Removed absolute positioning so it flows naturally in the column */}
              <div className="w-full flex justify-center pointer-events-none z-10 mt-6 md:mt-10">
                <img
                  src="/monogram.png"
                  alt="A|A Monogram"
                  className="w-28 md:w-40 mix-blend-multiply drop-shadow-[0_8px_12px_rgba(74,55,40,0.2)]"
                />
              </div>

              {/* MAIN HERO CONTENT */}
              {/* CHANGED: Added flex-1 to push the monogram up and the scroll button down */}
              <div className="flex-1 flex flex-col items-center justify-center text-center z-10 w-full px-6 my-4">
                {/* Intro */}
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8B7A66] font-light">
                  Together with their families
                </p>

                <p className="mt-3 text-[13px] leading-relaxed text-[#8B7A66] font-light font-serif">
                  joyfully invite you
                  <br />
                  to celebrate the wedding of
                </p>

                {/* Names */}
                {/* CHANGED: Scaled down margins and text sizes slightly for mobile safety */}
                <div className="my-8 flex flex-col items-center">
                  <h1
                    ref={heroTitleRef}
                    className="font-serif text-[60px] sm:text-[72px] leading-[0.95] tracking-[0.015em] text-[#362F2A] font-normal reveal"
                    style={{
                      textShadow:
                        "0 8px 20px rgba(74,55,40,0.15), 0 1px 1px rgba(255,255,255,0.5)",
                    }}
                  >
                    Ammar
                  </h1>

                  <span className="my-3 text-[24px] sm:text-[28px] italic text-[#B89056] font-serif">
                    &
                  </span>

                  <h1
                    className="font-serif text-[60px] sm:text-[72px] leading-[0.95] tracking-[0.015em] text-[#362F2A] font-normal reveal"
                    style={{
                      textShadow:
                        "0 8px 20px rgba(74,55,40,0.15), 0 1px 1px rgba(255,255,255,0.5)",
                    }}
                  >
                    Areej
                  </h1>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-5 my-4">
                  <div className="w-14 h-px bg-[#D8C5A5]" />
                  <span className="text-[#B89056] text-[12px]">✦</span>
                  <div className="w-14 h-px bg-[#D8C5A5]" />
                </div>

                {/* Date */}
                <div className="mt-4">
                  <p
                    className="font-serif text-[26px] sm:text-[28px] tracking-[0.05em] text-[#3D342C] reveal"
                    style={{ textShadow: "0 4px 12px rgba(74,55,40,0.1)" }}
                  >
                    01 January 2027
                  </p>
                  <p className="mt-2 uppercase text-[10px] tracking-[0.35em] text-[#9B8A76]">
                    Saturday
                  </p>
                </div>
              </div>
            </section>

            {/* --- PART 1.5: INTRODUCTION & COUNTDOWN --- */}
            <div className="w-full px-6 flex flex-col items-center">
              <div className="flex items-center gap-3 mt-12">
                <div className="w-16 h-px bg-[#D7C4A5]" />
                <div className="text-[#C6A46C] text-xl">❦</div>
                <div className="w-16 h-px bg-[#D7C4A5]" />
              </div>

              <p
                ref={bismillahRef}
                className="mt-16 text-3xl leading-loose text-[#4B4138] reveal"
              >
                بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>

              <div ref={twoSoulsRef} className="mt-10 space-y-5 reveal">
                <p className="text-[#B68A47] text-lg italic font-serif">
                  "And among His signs
                </p>
                <p className="text-[#433A32] text-lg leading-9 font-serif">
                  is that He created for you spouses
                  <br />
                  that you may find tranquility in them;
                  <br />
                  and He placed between you
                  <br />
                  affection and mercy."
                </p>
                <p className="text-[#8A7764] italic font-serif">
                  Surah Ar-Rum 30:21
                </p>
              </div>

              <div className="flex items-center gap-3 mt-20">
                <div className="w-16 h-px bg-[#D7C4A5]" />
                <div className="text-[#C6A46C] text-xl">❦</div>
                <div className="w-16 h-px bg-[#D7C4A5]" />
              </div>

              <section
                ref={countdownRef}
                className="relative w-full mt-24 py-20 flex flex-col items-center reveal"
              >
                {/* THE TORN PAPER BACKGROUND LAYER */}
                <div className="absolute inset-y-0 -left-20 -right-20 z-0 flex items-center justify-center pointer-events-none">
                  <img
                    src="/torn-paper-bg.png"
                    alt=""
                    className="w-full h-full object-fill opacity-95 drop-shadow-[0_15px_25px_rgba(74,55,40,0.15)]"
                  />
                </div>

                {/* THE FOREGROUND CONTENT */}
                <div className="relative z-10 flex flex-col items-center w-full">
                  <h2 className="text-4xl font-serif text-[#433A32]">
                    The Celebration Begins
                  </h2>
                  <p className="mt-3 text-[#8A7764]">
                    Counting the days until forever...
                  </p>

                  <div className="grid grid-cols-3 gap-4 mt-12">
                    {[
                      { label: "Days", val: days },
                      { label: "Hours", val: hours },
                      { label: "Minutes", val: mins },
                    ].map((time, i) => (
                      <div
                        key={i}
                        className="rounded-3xl bg-white/50 backdrop-blur-sm border border-[#E9DDC8]/60 py-7 px-2 shadow-sm flex flex-col items-center min-w-[95px]"
                      >
                        <h3 className="text-4xl font-serif text-[#B68A47]">
                          {String(time.val).padStart(2, "0")}
                        </h3>
                        <p className="uppercase tracking-[0.25em] text-[9px] mt-3 text-[#8B7966] font-semibold">
                          {time.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* --- Our Story --- */}
              <section className="relative w-full mt-32 pt-32 pb-32 flex flex-col items-center reveal">
                <div className="absolute inset-y-0 -top-10 -left-16 -right-16 z-0 pointer-events-none">
                  <img
                    src="/story-bg.webp"
                    alt=""
                    className="w-full h-full object-fill opacity-95 mix-blend-multiply drop-shadow-[0_15px_25px_rgba(74,55,40,0.1)]"
                  />
                </div>

                <img
                  src="/flower-top.webp"
                  alt=""
                  className="absolute top-10 -translate-x-1/2 w-[80px] opacity-80 pointer-events-none select-none mix-blend-multiply drop-shadow-[0_4px_6px_rgba(74,55,40,0.15)] z-10"
                />
                <img
                  src="/flower-left.webp"
                  alt=""
                  className="absolute -top-8 -left-10 w-72 opacity-100 pointer-events-none mix-blend-multiply drop-shadow-[0_12px_15px_rgba(74,55,40,0.25)] z-10"
                />
                <img
                  src="/flower-right.webp"
                  alt=""
                  className="absolute bottom-0 -right-10 w-72 opacity-100 pointer-events-none  mix-blend-multiply drop-shadow-[0_12px_15px_rgba(74,55,40,0.25)] z-10"
                />

                <div className="relative z-10 flex flex-col items-center">
                  <p className="uppercase tracking-[0.45em] text-[10px] text-[#A08C75] mb-4 font-semibold">
                    Our Journey
                  </p>
                  <h2
                    className="font-serif text-[56px] text-[#433A32] leading-none tracking-tight"
                    style={{ textShadow: "0 4px 12px rgba(74,55,40,0.1)" }}
                  >
                    Our Story
                  </h2>
                  <div className="flex items-center gap-5 mt-8 mb-16">
                    <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D6C3A7] to-transparent" />
                    <img
                      src="/divider-icon.webp"
                      className="w-28  mix-blend-darken "
                      alt="divider"
                    />
                    <div className="w-16 h-[1px] bg-gradient-to-l from-transparent via-[#D6C3A7] to-transparent" />
                  </div>
                </div>

                <div className="relative max-w-[330px] z-10 flex flex-col items-center text-center">
                  <span className="absolute -top-12 -left-6 text-[140px] font-serif text-[#B68A47]/10 leading-none pointer-events-none">
                    "
                  </span>
                  <h3 className="text-[36px] font-serif text-[#433A32] leading-snug tracking-wide">
                    Every forever <br />
                    <span className="italic text-[#B68A47] text-[30px]">
                      begins with
                    </span>{" "}
                    <br />a single moment.
                  </h3>
                  <p className="mt-8 text-[#7E7060] leading-[1.9] text-[15px] font-light max-w-[295px]">
                    Surrounded by the love of our families and blessed beyond
                    measure, we joyfully invite you to witness the beginning of
                    the greatest chapter of our lives.
                  </p>
                  <p className="mt-10 uppercase tracking-[0.35em] text-[10px] text-[#B68A47] font-semibold">
                    — Ammar & Areej —
                  </p>
                </div>

                <div className="relative mt-24 w-full flex justify-center">
                  <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[120px] font-serif text-[#B68A47]/5 tracking-[0.15em] pointer-events-none select-none z-0">
                    FOREVER
                  </h2>
                  <div className="relative w-[320px] h-[430px] z-10 drop-shadow-[0_20px_30px_rgba(74,55,40,0.15)]">
                    <div className="absolute inset-0 bg-[#C7A36A]/20 blur-3xl scale-90" />
                    <div
                      className="relative w-full h-full bg-[#F8F4ED] p-3"
                      style={{
                        clipPath:
                          "polygon(50% 0%, 100% 15%, 100% 100%, 0% 100%, 0% 15%)",
                      }}
                    >
                      <div
                        className="w-full h-full border border-[#D8BC87] p-[6px]"
                        style={{
                          clipPath:
                            "polygon(50% 0%, 100% 14%, 100% 100%, 0% 100%, 0% 14%)",
                        }}
                      >
                        <div
                          className="w-full h-full relative"
                          style={{
                            clipPath:
                              "polygon(50% 0%, 100% 13%, 100% 100%, 0% 100%, 0% 13%)",
                          }}
                        >
                          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#433A32]/40 to-transparent pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-32 flex items-center gap-5 z-10">
                  <div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-[#D6C3A7]" />
                  <img
                    src="/divider-icon.webp"
                    className="w-28 opacity-100 mix-blend-multiply"
                    alt="leaf"
                  />
                  <div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-[#D6C3A7]" />
                </div>
              </section>

              {/* --- Events --- */}
              <section
                ref={scheduleRef}
                className="w-full mt-32 flex flex-col items-center pb-20 reveal"
              >
                <p className="uppercase tracking-[0.35em] text-[9px] text-[#C4A47C] mb-4 font-bold">
                  Our Wedding Day
                </p>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mb-4 opacity-70"
                >
                  <path
                    d="M12 4L14 10L20 12L14 14L12 20L10 14L4 12L10 10L12 4Z"
                    fill="#C4A47C"
                  />
                  <circle cx="12" cy="12" r="1.5" fill="#FAF6EF" />
                </svg>
                <h2 className="font-serif text-[48px] text-[#433A32] leading-none mb-3 tracking-tight drop-shadow-[0_2px_10px_rgba(74,55,40,0.05)]">
                  Wedding Events
                </h2>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mb-6 opacity-70 rotate-180"
                >
                  <path
                    d="M12 4L14 10L20 12L14 14L12 20L10 14L4 12L10 10L12 4Z"
                    fill="#C4A47C"
                  />
                </svg>
                <p className="text-[#8A7764] text-[13px] tracking-wide mb-12">
                  Here's what to look forward to on our special day.
                </p>
                <div className="relative w-full max-w-[340px] px-2 flex justify-center">
                  <img
                    src="/events.webp"
                    alt="Wedding Timeline"
                    className="w-full h-auto mix-blend-multiply drop-shadow-[0_8px_20px_rgba(74,55,40,0.08)]"
                  />
                </div>
              </section>

              {/* --- Venue --- */}
              <section
                ref={locationRef}
                className="relative w-full mt-32 flex flex-col items-center z-10 pb-20 reveal"
              >
                <img
                  src="/building-sketch.webp"
                  alt=""
                  className="absolute top-40 -left-10 w-64 opacity-15 pointer-events-none mix-blend-multiply drop-shadow-sm"
                />
                <p className="uppercase tracking-[0.35em] text-[9px] text-[#C4A47C] mb-4 font-bold">
                  The Venue
                </p>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mb-4 opacity-70"
                >
                  <path
                    d="M12 4L14 10L20 12L14 14L12 20L10 14L4 12L10 10L12 4Z"
                    fill="#C4A47C"
                  />
                  <circle cx="12" cy="12" r="1.5" fill="#FAF6EF" />
                </svg>
                <h2 className="font-serif text-[48px] text-[#433A32] leading-none mb-3 tracking-tight drop-shadow-[0_2px_10px_rgba(74,55,40,0.05)]">
                  Venue
                </h2>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mb-6 opacity-70 rotate-180"
                >
                  <path
                    d="M12 4L14 10L20 12L14 14L12 20L10 14L4 12L10 10L12 4Z"
                    fill="#C4A47C"
                  />
                </svg>
                <p className="text-[#8A7764] text-[14px] text-center max-w-[260px] leading-relaxed mb-16">
                  We can't wait to celebrate with you
                  <br />
                  at our favorite place.
                </p>
                <div className="relative w-full max-w-[320px] aspect-[4/3] z-10 mb-10">
                  <img
                    src="/divider-icon.webp"
                    alt=""
                    className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 z-20 drop-shadow-md mix-blend-multiply"
                  />
                  <div className="absolute inset-0 rounded-t-[160px] rounded-b-sm border-[1.5px] border-[#C4A47C]/80 p-[4px] bg-[#FAF6EF] shadow-[0_15px_30px_rgba(74,55,40,0.1)]">
                    <div className="w-full h-full rounded-t-[154px] rounded-b-sm overflow-hidden relative">
                      <img
                        src="/venue.webp"
                        alt="Pearl Continental"
                        className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#433A32]/30 to-transparent pointer-events-none" />
                    </div>
                  </div>
                </div>
                <h3 className="text-[32px] font-serif text-[#433A32] mb-2 tracking-wide">
                  Pearl Continental
                </h3>
                <p className="uppercase tracking-[0.4em] text-[11px] text-[#B68A47] mb-5 font-semibold">
                  Karachi
                </p>
                <div className="flex items-center gap-1.5 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      viewBox="0 0 24 24"
                      fill="#C4A47C"
                      className="w-3.5 h-3.5 opacity-90 drop-shadow-sm"
                    >
                      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                    </svg>
                  ))}
                </div>
                <p className="uppercase tracking-[0.3em] text-[8px] text-[#8A7764] mb-6 font-medium">
                  Premium Luxury Venue
                </p>
                <div className="flex items-center gap-3 mb-8 w-full max-w-[200px] justify-center">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#D6C3A7]" />
                  <div className="w-1.5 h-1.5 rotate-45 bg-[#C4A47C] opacity-60" />
                  <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#D6C3A7]" />
                </div>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#433A32"
                  strokeWidth="1.5"
                  className="w-5 h-5 mb-3 opacity-80"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="text-[14px] text-[#433A32] mb-1 font-medium">
                  Club Road, Karachi
                </p>
                <p className="text-[12px] text-[#8A7764] mb-10">
                  Sindh 75530, Pakistan
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative p-[5px] rounded-full bg-[#EADDCA]/30 border border-[#C4A47C]/40 shadow-[0_4px_15px_rgba(74,55,40,0.05)] hover:scale-105 hover:shadow-[0_6px_20px_rgba(74,55,40,0.1)] transition-all duration-500 cursor-pointer mb-3 inline-block"
                >
                  <div className="px-8 py-3.5 rounded-full border border-[#C4A47C]/80 bg-gradient-to-b from-[#FAF6EF] to-[#EADDCA]/60 flex items-center gap-4">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#433A32"
                      strokeWidth="2"
                      className="w-4 h-4"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span className="uppercase tracking-[0.2em] text-[10px] text-[#433A32] font-bold mt-[2px]">
                      View Directions
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#433A32"
                      strokeWidth="2"
                      className="w-4 h-4"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </a>
                <p className="font-serif italic text-[11px] text-[#8A7764] mb-12">
                  Open in Google Maps
                </p>
                <div className="flex items-center w-full max-w-[340px] px-4 mb-8">
                  <div className="flex-1 border-t border-dashed border-[#C4A47C]/40" />
                  <img
                    src="/divider-icon.webp"
                    alt=""
                    className="w-6 mx-3 opacity-60 mix-blend-multiply"
                  />
                  <div className="flex-1 border-t border-dashed border-[#C4A47C]/40" />
                </div>
                <div className="w-full max-w-[340px] h-[180px] px-4">
                  <div className="w-full h-full rounded-2xl border border-[#C4A47C]/50 p-[3px] bg-[#FAF6EF] shadow-[0_8px_20px_rgba(74,55,40,0.08)]">
                    <img
                      src="/map-snapshot.webp"
                      alt="Map location"
                      className="w-full h-full object-cover rounded-xl opacity-90 mix-blend-multiply"
                    />
                  </div>
                </div>
              </section>

              {/* --- THANK YOU --- */}
              <section className="relative w-full mt-14  flex flex-col items-center justify-center overflow-visible">
                <img
                  src="/thank-you.webp"
                  alt="Thank You from Ammar & Areej"
                  className="w-[140%] max-w-none h-auto object-contain mix-blend-multiply drop-shadow-[0_10px_25px_rgba(74,55,40,0.05)] pointer-events-none select-none"
                />
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
