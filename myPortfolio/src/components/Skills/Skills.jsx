import React from "react";
import { SkillsInfo } from "../../constants";
import {
  SiAxios,
  SiSocketdotio,
  SiJsonwebtokens,
  SiRedis,
  SiDocker,
  SiAmazonwebservices,
  SiRender,
} from "react-icons/si";
import {
  FaDatabase,
  FaServer,
  FaShieldAlt,
  FaFileUpload,
  FaBolt,
  FaCogs,
  FaDesktop,
  FaNetworkWired,
  FaSitemap,
  FaProjectDiagram,
} from "react-icons/fa";
import { MdSchedule } from "react-icons/md";

const iconMap = {
  sql: FaDatabase,
  axios: SiAxios,
  api: FaServer,
  socket: SiSocketdotio,
  jwt: SiJsonwebtokens,
  rbac: FaShieldAlt,
  multer: FaFileUpload,
  inngest: MdSchedule,
  redis: SiRedis,
  oop: FaCogs,
  dbms: FaDatabase,
  os: FaDesktop,
  networks: FaNetworkWired,
  design: FaSitemap,
  distributed: FaProjectDiagram,
  docker: SiDocker,
  thunder: FaBolt,
  render: SiRender,
  aws: SiAmazonwebservices,
};

const SkillIcon = ({ skill }) => {
  if (skill.logo) {
    return (
      <img
        src={skill.logo}
        alt=""
        loading="lazy"
        decoding="async"
        className="w-5 h-5 object-contain shrink-0"
      />
    );
  }

  const Icon = iconMap[skill.icon];
  if (!Icon) return null;

  return <Icon className="w-5 h-5 text-copper shrink-0" aria-hidden />;
};

const Skills = () => (
  <section
    id="skills"
    className="relative py-16 sm:py-20 px-5 sm:px-[7vw] lg:px-[12vw]"
  >
    <div className="text-center mb-12">
      <h2 className="title-3d text-3xl sm:text-4xl font-bold">Skills</h2>
      <div className="accent-line" />
      <p className="text-mist mt-4 text-base max-w-2xl mx-auto">
        Languages, frameworks, and tools I use to design and ship production systems.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {SkillsInfo.map((category) => (
        <div key={category.title} className="card-3d px-5 py-6 rounded-2xl h-full">
          <h3 className="text-base sm:text-lg font-semibold text-foam mb-4 text-center">
            {category.title}
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            {category.skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-2 bg-ink/80 border border-line rounded-lg py-2.5 px-2.5 hover:border-copper transition-colors min-h-[44px] min-w-0"
              >
                <SkillIcon skill={skill} />
                <span className="text-xs sm:text-[13px] text-foam font-medium leading-tight break-words min-w-0">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
