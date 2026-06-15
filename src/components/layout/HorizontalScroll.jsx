import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const HorizontalScroll = ({ children }) => {
  const targetRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Apply a smooth spring to the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 25,
    mass: 0.1,
  });

  const xTrack = useTransform(smoothProgress, [0, 1], ["0%", "calc(-100% + 100vw)"]);

  if (isMobile) {
    // On mobile, just stack them normally for better UX
    return <div className="flex flex-col w-full">{children}</div>;
  }

  return (
    <section ref={targetRef} className="relative h-[700vh] bg-transparent">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x: xTrack }} className="flex">
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default HorizontalScroll;
