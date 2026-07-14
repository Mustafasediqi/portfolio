"use client";

export default function Footer() {
  return (
    <footer
      className="
      relative
      w-full
      bg-gradient-to-b
      from-[#13171e]
      to-[#0a0c0f]
      border-t
      border-white/[0.03]
      py-16
      px-6
      md:px-12
      select-none
      overflow-hidden
      "
    >

      {/* Background watermark */}
      <div
        className="
        absolute
        inset-0
        pointer-events-none
        overflow-hidden
        z-0
        flex
        items-center
        justify-center
        "
      >
        <div
          className="
          text-[16vw]
          font-black
          text-white/[0.015]
          tracking-tighter
          leading-none
          whitespace-nowrap
          uppercase
          font-sans
          "
        >
          MUSTAFA
        </div>
      </div>


      {/* Glow */}
      <div
        className="
        absolute
        bottom-0
        left-1/3
        w-[400px]
        h-[400px]
        bg-amber-500/[0.03]
        blur-[130px]
        rounded-full
        pointer-events-none
        z-0
        "
      />



      <div className="max-w-7xl mx-auto relative z-10">


        {/* Top section */}

        <div
          className="
          flex
          flex-col
          sm:flex-row
          items-center
          justify-between
          gap-8
          pb-8
          border-b
          border-white/[0.05]
          "
        >


          {/* Brand */}

          <div className="text-center sm:text-left">

            <p
              className="
              text-white
              font-black
              text-lg
              uppercase
              tracking-tight
              "
            >
              Mustafa<span className="text-amber-400">.</span>
            </p>


            <p
              className="
              text-zinc-500
              text-xs
              font-mono
              mt-1
              tracking-widest
              "
            >
              SOFTWARE ENGINEER / AI ENGINEER
            </p>

          </div>





          {/* Links */}

          <div
            className="
            flex
            items-center
            gap-8
            text-xs
            font-mono
            uppercase
            tracking-widest
            "
          >


            <a
              href="https://github.com/Mustafasediqi"
              target="_blank"
              rel="noopener noreferrer"

              className="
              text-zinc-400
              hover:text-amber-400
              transition-colors
              duration-300
              relative
              py-1
              after:absolute
              after:bottom-0
              after:left-0
              after:h-[1px]
              after:w-0
              hover:after:w-full
              after:bg-amber-400/50
              after:transition-all
              after:duration-300
              "
            >
              GitHub
            </a>



            <a
              href="https://www.linkedin.com/in/mustafa-sediqi-a92414421"
              target="_blank"
              rel="noopener noreferrer"

              className="
              text-zinc-400
              hover:text-amber-400
              transition-colors
              duration-300
              relative
              py-1
              after:absolute
              after:bottom-0
              after:left-0
              after:h-[1px]
              after:w-0
              hover:after:w-full
              after:bg-amber-400/50
              after:transition-all
              after:duration-300
              "
            >
              LinkedIn
            </a>



            <a
              href="#contact"

              className="
              text-zinc-400
              hover:text-amber-400
              transition-colors
              duration-300
              relative
              py-1
              after:absolute
              after:bottom-0
              after:left-0
              after:h-[1px]
              after:w-0
              hover:after:w-full
              after:bg-amber-400/50
              after:transition-all
              after:duration-300
              "
            >
              Contact
            </a>


          </div>


        </div>





        {/* Bottom section */}

        <div
          className="
          pt-8
          flex
          flex-col
          sm:flex-row
          items-center
          justify-between
          gap-4
          "
        >


          <span
            className="
            text-zinc-600
            text-xs
            font-mono
            uppercase
            tracking-wider
            text-center
            sm:text-left
            "
          >
            © {new Date().getFullYear()} Mustafa Sediqi. Crafting digital products.
          </span>



          <span
            className="
            flex
            items-center
            gap-2
            text-zinc-600
            text-xs
            font-mono
            "
          >

            <span
              className="
              w-1.5
              h-1.5
              rounded-full
              bg-emerald-400/50
              animate-pulse
              "
            />

            Kabul, Afghanistan

          </span>


        </div>


      </div>

    </footer>
  );
}