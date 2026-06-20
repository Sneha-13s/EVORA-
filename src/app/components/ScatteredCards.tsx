import { motion } from "motion/react";
import { useEffect, useState } from "react";

type CardConfig = {
  url: string;
  alt: string;
  wVw: number;
  ratio: number;
  style: Record<string, string | number>;
  float: { y: number[]; duration: number };
};

const allPhotos: CardConfig[] = [
  // Women
  {
    url: "https://images.unsplash.com/photo-1533392151650-269f96231f65?w=400&h=520&fit=crop&auto=format",
    alt: "woman portrait",
    wVw: 11, ratio: 210 / 160,
    style: { top: "6%", left: "2%", rotate: -6 },
    float: { y: [0, -8, 0], duration: 7 },
  },
  {
    url: "https://images.unsplash.com/photo-1681943164155-38da51cd98fb?w=300&h=420&fit=crop&auto=format",
    alt: "woman face portrait",
    wVw: 10, ratio: 195 / 140,
    style: { top: "3%", right: "7%", rotate: 5 },
    float: { y: [0, -12, 0], duration: 8 },
  },
  {
    url: "https://images.unsplash.com/photo-1587677171791-8b93c752999b?w=280&h=380&fit=crop&auto=format",
    alt: "woman face closeup",
    wVw: 9, ratio: 175 / 130,
    style: { bottom: "18%", right: "11%", rotate: 6 },
    float: { y: [0, -7, 0], duration: 10 },
  },
  {
    url: "https://images.unsplash.com/photo-1619630723593-eb73d4f2ca95?w=300&h=420&fit=crop&auto=format",
    alt: "woman pearl necklace",
    wVw: 10, ratio: 200 / 145,
    style: { bottom: "5%", left: "19%", rotate: -5 },
    float: { y: [0, 11, 0], duration: 8.5 },
  },
  {
    url: "https://images.unsplash.com/photo-1668687478825-60365944b452?w=300&h=400&fit=crop&auto=format",
    alt: "woman curly hair",
    wVw: 10, ratio: 185 / 140,
    style: { top: "18%", left: "13%", rotate: 7 },
    float: { y: [0, -10, 0], duration: 7.5 },
  },
  {
    url: "https://images.unsplash.com/photo-1651397702929-1688cbac1b34?w=280&h=380&fit=crop&auto=format",
    alt: "woman face bw",
    wVw: 9, ratio: 175 / 130,
    style: { top: "45%", left: "4%", rotate: -3 },
    float: { y: [0, 8, 0], duration: 9.5 },
  },
  // Men
  {
    url: "https://images.unsplash.com/photo-1620122830785-a18b43585b44?w=320&h=440&fit=crop&auto=format",
    alt: "man suit editorial",
    wVw: 11, ratio: 205 / 150,
    style: { top: "4%", left: "25%", rotate: 4 },
    float: { y: [0, 10, 0], duration: 9 },
  },
  {
    url: "https://images.unsplash.com/photo-1676439777386-d67cd2b32e7b?w=300&h=420&fit=crop&auto=format",
    alt: "man sweater portrait",
    wVw: 11, ratio: 215 / 155,
    style: { top: "37%", right: "3%", rotate: -4 },
    float: { y: [0, 9, 0], duration: 11 },
  },
  {
    url: "https://images.unsplash.com/photo-1676439777465-f449d9aa1548?w=300&h=420&fit=crop&auto=format",
    alt: "man beard portrait",
    wVw: 10, ratio: 200 / 145,
    style: { bottom: "4%", right: "27%", rotate: 3 },
    float: { y: [0, -9, 0], duration: 12 },
  },
  {
    url: "https://images.unsplash.com/photo-1635380241498-e022e7b4646d?w=300&h=420&fit=crop&auto=format",
    alt: "man suit bw",
    wVw: 9, ratio: 185 / 135,
    style: { top: "22%", right: "19%", rotate: -7 },
    float: { y: [0, 6, 0], duration: 13 },
  },
];

// Subset for mobile — only edge cards, fewer total
const mobilePhotos: CardConfig[] = [
  {
    url: "https://images.unsplash.com/photo-1533392151650-269f96231f65?w=300&h=400&fit=crop&auto=format",
    alt: "woman portrait",
    wVw: 28, ratio: 210 / 160,
    style: { top: "8%", left: "-6%", rotate: -8 },
    float: { y: [0, -6, 0], duration: 7 },
  },
  {
    url: "https://images.unsplash.com/photo-1620122830785-a18b43585b44?w=280&h=380&fit=crop&auto=format",
    alt: "man suit editorial",
    wVw: 26, ratio: 205 / 150,
    style: { top: "6%", right: "-5%", rotate: 7 },
    float: { y: [0, 8, 0], duration: 9 },
  },
  {
    url: "https://images.unsplash.com/photo-1668687478825-60365944b452?w=280&h=380&fit=crop&auto=format",
    alt: "woman curly hair",
    wVw: 25, ratio: 185 / 140,
    style: { top: "38%", left: "-7%", rotate: -5 },
    float: { y: [0, -8, 0], duration: 8 },
  },
  {
    url: "https://images.unsplash.com/photo-1676439777386-d67cd2b32e7b?w=280&h=380&fit=crop&auto=format",
    alt: "man sweater portrait",
    wVw: 26, ratio: 215 / 155,
    style: { top: "35%", right: "-6%", rotate: 6 },
    float: { y: [0, 7, 0], duration: 11 },
  },
  {
    url: "https://images.unsplash.com/photo-1619630723593-eb73d4f2ca95?w=280&h=380&fit=crop&auto=format",
    alt: "woman pearl necklace",
    wVw: 24, ratio: 200 / 145,
    style: { bottom: "10%", left: "-4%", rotate: -6 },
    float: { y: [0, 9, 0], duration: 9.5 },
  },
  {
    url: "https://images.unsplash.com/photo-1676439777465-f449d9aa1548?w=280&h=380&fit=crop&auto=format",
    alt: "man beard portrait",
    wVw: 24, ratio: 200 / 145,
    style: { bottom: "8%", right: "-5%", rotate: 5 },
    float: { y: [0, -7, 0], duration: 10 },
  },
];

function useBreakpoint() {
  const [bp, setBp] = useState<"mobile" | "tablet" | "desktop">("desktop");
  useEffect(() => {
    const check = () => {
      const w = window.innerWidth;
      setBp(w < 640 ? "mobile" : w < 1024 ? "tablet" : "desktop");
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return bp;
}

export function ScatteredCards() {
  const bp = useBreakpoint();

  const isMobile = bp === "mobile";
  const isTablet = bp === "tablet";

  // Scale factor for card sizes
  const scaleFactor = isMobile ? 1 : isTablet ? 1.3 : 1.6;

  const photos = isMobile ? mobilePhotos : allPhotos;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden" style={{ background: "#080808" }}>
      {photos.map((photo, i) => {
        const wVw = photo.wVw * scaleFactor;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "absolute",
              width: `${wVw}vw`,
              height: `calc(${wVw}vw * ${photo.ratio})`,
              rotate: photo.style.rotate as number,
              ...(Object.fromEntries(
                Object.entries(photo.style).filter(([k]) => k !== "rotate")
              ) as React.CSSProperties),
            }}
          >
            <motion.div
              animate={{ y: photo.float.y }}
              transition={{
                duration: photo.float.duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "4px",
                overflow: "hidden",
                boxShadow: "0 8px 40px rgba(0,0,0,0.75), 0 2px 8px rgba(0,0,0,0.5)",
              }}
            >
              <img
                src={photo.url}
                alt={photo.alt}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "grayscale(100%) brightness(0.7) contrast(1.15)",
                  display: "block",
                }}
              />
            </motion.div>
          </motion.div>
        );
      })}

      {/* Dark center vignette — stronger on mobile so text stays readable */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isMobile
            ? "radial-gradient(ellipse 90% 55% at 50% 50%, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.65) 60%, transparent 100%)"
            : "radial-gradient(ellipse 55% 60% at 50% 50%, rgba(8,8,8,0.82) 0%, rgba(8,8,8,0.55) 50%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Edge fade */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 120% 120% at 50% 50%, transparent 40%, rgba(8,8,8,0.65) 100%)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Subtle violet tint */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(60,20,120,0.07)",
          pointerEvents: "none",
          zIndex: 3,
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
}
