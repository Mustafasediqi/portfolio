"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function ProjectCard({
  number,
  title,
  category,
  description,
  stack = [],
  images = [],
  link,
  index,
}) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const yTextParallax = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  const yGalleryParallax = useTransform(
    scrollYProgress,
    [0, 1],
    ["-6%", "6%"]
  );

  const cardOpacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [0.4, 1, 1, 0.4]
  );


  // Auto image rotation
  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setActiveImage((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 3500);

    return () => clearInterval(timer);

  }, [images.length]);


  const isImageRight = index % 2 === 0;


  const positions = [
    { rotate: -6, translate: "-16px -8px" },
    { rotate: 0, translate: "0px 0px" },
    { rotate: 6, translate: "16px 12px" },
  ];


  const positionsHover = [
    { rotate: -12, translate: "-40px -20px" },
    { rotate: 0, translate: "0px 0px" },
    { rotate: 12, translate: "40px 24px" },
  ];


  return (
    <motion.div
      ref={cardRef}
      style={{ opacity: cardOpacity }}

      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}

      className="group block w-full max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 relative select-none"
    >


      <div
        className={`absolute top-1/2 -translate-y-1/2 w-[400px] h-[400px]
        bg-gradient-to-tr from-amber-500/5 via-cyan-500/5 to-transparent
        blur-[120px] rounded-full opacity-30
        group-hover:opacity-100 transition duration-700
        pointer-events-none z-0
        ${
          isImageRight ? "left-10" : "right-10"
        }`}
      />


      <div className="grid md:grid-cols-12 gap-8 md:gap-16 items-center relative z-10">


        {/* TEXT */}

        <motion.div
          style={{ y: yTextParallax }}

          className={`space-y-6 md:col-span-5 ${
            isImageRight ? "md:order-1" : "md:order-2"
          }`}
        >

          <div className="space-y-2">

            <div className="flex justify-between font-mono text-xs text-zinc-500">

              <span className="font-bold group-hover:text-amber-400 transition">
                {number}
              </span>

              <span className="uppercase tracking-widest">
                // {category}
              </span>

            </div>


            <a
              href={link || "#"}
              target={link?.startsWith("http") ? "_blank" : undefined}
              rel={
                link?.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }

              className="flex items-center gap-3 text-3xl md:text-4xl
              font-extrabold text-white hover:text-amber-400 transition"
            >

              {title}


              <span
                className="
                text-xl text-amber-400
                opacity-0
                -translate-x-2
                group-hover:opacity-100
                group-hover:translate-x-0
                transition
                "
              >
                →
              </span>

            </a>

          </div>



          <p className="text-sm md:text-base leading-relaxed text-zinc-400">
            {description}
          </p>



          <div className="flex flex-wrap gap-2">

            {stack.map((tech)=>(
              <span
                key={tech}
                className="
                px-2.5 py-1
                rounded-md
                text-[11px]
                font-mono
                border border-white/5
                bg-white/[0.02]
                text-zinc-400
                "
              >
                {tech}
              </span>
            ))}

          </div>


        </motion.div>





        {/* IMAGE AREA */}


        <motion.div

          style={{ y: yGalleryParallax }}

          className={`relative aspect-[16/10] w-full md:col-span-7
          ${
            isImageRight ? "md:order-2" : "md:order-1"
          }`}
        >


          {images.length > 0 && (

            <AnimatePresence mode="wait">

              <motion.div

                key={images[activeImage]}

                initial={{
                  opacity:0,
                  scale:1.08,
                  x:40
                }}

                animate={{
                  opacity:1,
                  scale:1,
                  x:0
                }}

                exit={{
                  opacity:0,
                  scale:0.95,
                  x:-40
                }}

                transition={{
                  duration:0.8
                }}

                className="
                absolute inset-0
                rounded-2xl
                overflow-hidden
                border border-white/10
                shadow-[0_20px_50px_rgba(0,0,0,0.5)]
                "
              >


                <img
                  src={images[activeImage]}
                  alt={`${title} preview`}
                  className="
                  w-full
                  h-full
                  object-cover
                  "
                />



                <div className="
                absolute inset-0
                bg-gradient-to-t
                from-black/40
                via-transparent
                to-transparent
                "/>


              </motion.div>


            </AnimatePresence>

          )}



          {/* dots */}

          <div className="
          absolute bottom-5 left-1/2
          -translate-x-1/2
          flex gap-2 z-20
          ">

            {images.map((_,i)=>(

              <button

                key={i}

                onClick={()=>setActiveImage(i)}

                className={`
                h-2 rounded-full transition-all
                ${
                  activeImage===i
                  ? "w-8 bg-white"
                  : "w-2 bg-white/40"
                }
                `}
              />

            ))}

          </div>



        </motion.div>



      </div>


    </motion.div>
  );
}