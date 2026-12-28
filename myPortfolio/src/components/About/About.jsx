import { TypeAnimation } from "react-type-animation";
import profileImage from "../../assets/Profile.jpeg";

const About = () => {
  return (
    <section
      id="about"
      className="relative py-10 sm:py-12 px-5 sm:px-[7vw] lg:px-[20vw]"
    >
      <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-14">
        <div className="md:w-[52%] text-center md:text-left">
          <p className="text-copper font-mono text-sm mb-3">Hi, my name is</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foam leading-tight">
            Anurag Kumar
          </h1>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mt-4 text-mist">
            I am a{" "}
            <span className="text-copper">
              <TypeAnimation
                sequence={[
                  "Fullstack Developer",
                  2000,
                  "Web Developer",
                  2000,
                  "Backend Developer",
                  2000,
                  "Problem Solver",
                  2000,
                  ""
                ]}
                speed={50}
                repeat={Infinity}
                cursor={true}
              />
            </span>
          </h2>
          <p className="text-base md:text-lg text-mist mt-6 leading-relaxed max-w-xl">
            Full-Stack Developer with hands-on experience building MERN stack applications, focused on backend development, RESTful
            API design, and role-based access control. Strong foundation in data structures and algorithms, database design, and
            application security, with practical exposure to real-time systems, concurrency control, payments, and AI applications.
          </p>
          <a
            href="https://drive.google.com/file/d/1PFulNLdDotLcftsL6gBOx_V5VugUPVxI/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d inline-block mt-8 py-3 px-7 rounded-full text-sm font-semibold tracking-wide"
          >
            Download Resume
          </a>
        </div>

        <div className="md:w-[48%] flex justify-center md:justify-end">
          <div className="w-44 h-44 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full p-[3px] bg-gradient-to-br from-[#f8e1c4] via-[#e8a87c] to-[#8b5a3c] shadow-[0_16px_50px_rgba(232,168,124,0.35)]">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-ink">
              <img
                src={profileImage}
                alt="Anurag Kumar"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                draggable="false"
                className="absolute inset-0 w-full h-full rounded-full object-cover select-none"
                style={{ objectPosition: "center 18%", transform: "scale(1.12)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
