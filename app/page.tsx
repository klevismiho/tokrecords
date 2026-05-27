import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tok Records — Albanian Music, Heard Worldwide",
  description:
    "Tok Records helps Albanian artists get their music placed, distributed and promoted across the world.",
};

const services = [
  {
    num: "01",
    title: "Music publishing",
    body: "We handle the rights, the paperwork, and the royalties — so you can focus on making music. Your catalogue is protected and every stream, sync, and placement works for you.",
  },
  {
    num: "02",
    title: "Distribution & promotion",
    body: "We get your music on Spotify, Apple Music, and every major platform — backed by a real promotion strategy across social media and editorial channels.",
  },
  {
    num: "03",
    title: "Playlist placement",
    body: "We have built and maintained a network of playlists with real followers. When your song is ready, we know exactly where to put it.",
  },
];

const reasons = [
  "Your music on every major streaming platform",
  "Placement in curated playlists with real reach",
  "Social media promotion tailored to your release",
  "Full transparency — you always know what we do",
  "You keep your independence. Always.",
];

function IconInstagram() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconYoutube() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon
        points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="bg-white text-black min-h-screen font-sans">
      <div className="max-w-6xl mx-auto border-x border-black min-h-screen">
        {/* Nav */}
        <nav className="flex items-center justify-between px-12 py-7 border-b border-black">
          <span className="font-serif text-lg font-bold tracking-widest uppercase">
            Tok Records
          </span>
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/tokrecords/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black/40 hover:text-black transition-colors duration-200"
              aria-label="Instagram"
            >
              <IconInstagram />
            </a>
            <a
              href="https://www.youtube.com/@tokrecords"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black/40 hover:text-black transition-colors duration-200"
              aria-label="YouTube"
            >
              <IconYoutube />
            </a>
            <a
              href="https://www.instagram.com/tokrecords/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-widest uppercase text-black/40 hover:text-black transition-colors duration-200"
            >
              Contact
            </a>
          </div>
        </nav>

        {/* Hero */}
        <section className="px-6 md:px-12 pt-16 md:pt-24 pb-14 md:pb-20 border-b border-black">
          <p className="text-sm tracking-[0.14em] uppercase text-black/40 mb-8 font-sans">
            Albanian music — heard worldwide
          </p>
          <h1 className="font-serif text-[48px] md:text-[82px] leading-none font-normal max-w-[620px] mb-10">
            Your music deserves to be heard.
          </h1>
          <p className="text-base leading-relaxed max-w-[440px] text-black/60 font-sans">
            Tok Records promotes, distributes and places Albanian artists on the global
            stage. We handle the reach so you can focus on the music.
          </p>
        </section>

        {/* Who we are */}
        <section className="px-6 md:px-12 py-14 md:py-20 border-b border-black grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          <div>
            <p className="text-sm tracking-[0.14em] uppercase text-black/40 mb-6 font-sans">
              Who we are
            </p>
            <h2 className="font-serif text-[34px] md:text-[42px] leading-tight font-normal">
              We grew up on this music too.
            </h2>
          </div>
          <div className="flex items-center">
            <p className="text-base leading-relaxed text-black/60 font-sans">
              Tok Records was built by people who know the Albanian music scene from
              the inside. We have seen great artists go unheard simply because
              they lacked the right connections and infrastructure. We exist to
              fix that — with direct playlist relationships, a real distribution
              pipeline, and a promotion approach built for how people actually
              discover music today.
            </p>
          </div>
        </section>

        {/* What we do */}
        <section className="px-6 md:px-12 py-14 md:py-20 border-b border-black">
          <p className="text-sm tracking-[0.14em] uppercase text-black/40 mb-10 md:mb-12 font-sans">
            What we do
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-black">
            {services.map((service, i) => (
              <div
                key={service.num}
                className={`pt-10 pb-8 md:pb-2 ${
                  i < services.length - 1
                    ? "border-b border-black md:border-b-0 md:border-r md:border-black md:mr-10 md:pr-10"
                    : ""
                }`}
              >
                <p className="text-sm text-black/30 tracking-widest mb-6 md:mb-8 font-sans">
                  {service.num}
                </p>
                <h3 className="font-serif text-[24px] md:text-[26px] font-normal mb-4">
                  {service.title}
                </h3>
                <p className="text-base leading-relaxed text-black/55 font-sans">
                  {service.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Vision */}
        <section className="px-6 md:px-12 py-14 md:py-20 border-b border-black">
          <p className="text-sm tracking-[0.14em] uppercase text-black/40 mb-12 font-sans">
            Our vision
          </p>
          <blockquote className="font-serif text-[32px] md:text-[48px] leading-tight font-normal max-w-[680px] text-black">
            "Albanian artists are world-class. The world just hasn't caught up yet."
          </blockquote>
          <p className="text-base leading-relaxed text-black/55 font-sans max-w-[480px] mt-10">
            The talent has always been here. What has been missing is the
            infrastructure to carry it further. Tok Records is that infrastructure —
            connecting Albanian music to global audiences, one release at a time.
          </p>
        </section>

        {/* Work with us */}
        <section className="px-6 md:px-12 py-14 md:py-20 border-b border-black grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          <div>
            <p className="text-sm tracking-[0.14em] uppercase text-black/40 mb-6 font-sans">
              Work with us
            </p>
            <h2 className="font-serif text-[34px] md:text-[42px] leading-tight font-normal mb-6">
              Ready to get your music out there?
            </h2>
            <p className="text-base leading-relaxed text-black/60 font-sans mb-10">
              Reach out on Instagram. Our team listens to everything we receive
              and we will get back to you. If your music is a fit, we move fast.
            </p>
            <a
              href="https://www.instagram.com/tokrecords/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-xs tracking-widest uppercase border-b border-black pb-1 hover:text-black/50 hover:border-black/50 transition-colors duration-200"
            >
              Reach out on Instagram <span>→</span>
            </a>
          </div>
          <div className="flex flex-col justify-center gap-6 border-t border-black pt-10 md:pt-0 md:border-t-0 md:border-l md:border-black md:pl-16">
            {reasons.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="w-1 h-1 bg-black rounded-full shrink-0" />
                <span className="text-base text-black/60 font-sans">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 md:px-12 py-6 flex items-center justify-between">
          <span className="text-xs font-bold tracking-widest uppercase text-black/30 font-sans">
            Tok Records
          </span>
          <div className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/tokrecords/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black/25 hover:text-black transition-colors duration-200"
              aria-label="Instagram"
            >
              <IconInstagram />
            </a>
            <a
              href="https://www.youtube.com/@tokrecords"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black/25 hover:text-black transition-colors duration-200"
              aria-label="YouTube"
            >
              <IconYoutube />
            </a>
            <span className="text-xs text-black/25 font-sans">© 2024 Tok Records</span>
          </div>
        </footer>
      </div>
    </main>
  );
}