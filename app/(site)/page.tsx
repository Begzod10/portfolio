import Button from "@/components/Button";
import Link from "next/link";
import Container from "@/components/Container";
import Image from "next/image";

import { ProjectCard } from "@/components/ProjectCard";

// import skills from "@/data/skills.json";
// import projects from "@/data/projects.json";
// import home from "@/data/home.json";

import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa";
import { TechJson, TechItem } from "@/types/skills";
import { Project } from "@/types/projects";
import { PortfolioData } from "@/types/home";
import { getJson } from "@/lib/getJson";
import { FaInstagram } from "react-icons/fa6";
import projectsJson from "@/data/projects.json";
import skillsJson from "@/data/skills.json";
import homeJson from "@/data/home.json";

function getAllTech(data: TechJson): TechItem[] {
   const arr: TechItem[] = [];
   const keys = Object.keys(data) as (keyof TechJson)[];

   for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const items: TechItem[] = data[key];
      arr.push(...items); // spread array elements
   }

   return arr;
}

export default async function Home() {
   // const skills = await getJson<TechJson>("jsons/skills");
   // const projects = await getJson<Project[]>("jsons/projects");
   // const home = await getJson<PortfolioData>("jsons/home");
   const skills: TechJson = JSON.parse(JSON.stringify(skillsJson))
   const projects: Project[] = JSON.parse(JSON.stringify(projectsJson))
   const home: PortfolioData = JSON.parse(JSON.stringify(homeJson))

   // const { data: projects } = useJson<Project[]>("jsons/projects");
   // const { data: home } = useJson<PortfolioData>("jsons/home");

   return (
      <>
         <section
            className="
              flex flex-col items-center justify-center gap-6
              h-[calc(100vh-100px)]
              px-20
              md-max:px-12
              sm-max:px-6
              text-center

            "
         >
            <h1
               className="
                font-bold text-white leading-tight
                text-[55px]
                xl-max:text-[48px]
                lg-max:text-[42px]
                md-max:text-[36px]
                sm-max:text-[30px]
            "
            >
               {home?.promo?.title}
               {/* Hi 👋 I'm Begzod Jumaniyozov */}
            </h1>

            <p
               className="
                text-white font-semibold
                text-[20px]
                xl-max:text-[18px]
                lg-max:text-[17px]
                md-max:text-[16px]
                sm-max:text-[15px]
                max-w-[1000px]
                md-max:max-w-[720px]
                sm-max:max-w-[560px]
            "
            >
               {home?.promo.desc}
               {/* Senior Backend Developer │ API & Database Architect │ Cloud & DevOps Specialist │ Scalable Systems Engineer */}
            </p>

            <div
               className="
                mt-6 flex gap-4
                md-max:flex-col
                md-max:w-full md-max:max-w-[420px]
            "
            >
               <Link href="/contact" className="contents">
                  <Button className="border border-transparent md-max:w-full">Contact</Button>
               </Link>

               <Link href="/projects" className="contents">
                  <Button variant="secondary" className="md-max:w-full">
                     Projects
                  </Button>
               </Link>
            </div>
         </section>
         <section className={`mt-5 `}>
            <h3 className={"section-header"}>About</h3>
            <Container>
               <div
                  className={`
                  flex flex-col gap-5
                  col-span-12 rounded-2xl mt-5 w-full p-10 bg-gradient-to-r
                  from-[#424242]/[.28] to-[#737373]/[.39]

                  sm-max:p-5
                  `}
               >
                  <p className={"font-normal text-[16px] text-white "}>
                     {home?.about.desc}
                     {/* I’m Begzod Jumaniyozov, a backend developer and system architect specializing in APIs, databases, and cloud infrastructure. With over 5 years of experience, I design and build secure, scalable, and efficient systems that help businesses automate processes and deliver real-world impact.\n\nMy work spans across large-scale education platforms, service ecosystems, and automation systems — including projects like Gennis Platform, Gennis Classroom, TisEdu.uz, MMTB, and CutZilla. I focus on clean architecture, performance optimization, and seamless DevOps workflows across distributed services.\n\nI’m passionate about solving complex engineering challenges, crafting modular backend systems, and creating technology that grows with users. */}
                  </p>
                  <div className={"flex flex-col gap-4 "}>
                     <h1 className={"text-white font-bold text-xl"}>Skills</h1>
                     <div className={"flex flex-wrap gap-3"}>
                        {getAllTech(skills).map((skill, i) => (
                           <div
                              key={i}
                              className="flex gap-2 items-center justify-center
                                 px-[20px] py-[5px] rounded-3xl
                                 border border-(--color-border)
                                 sm-max:gap-1
                                 "
                           >
                              {skill?.icon && (
                                 <Image
                                    src={skill.icon}
                                    alt={skill.name}
                                    width={20}
                                    height={20}
                                    priority
                                 />
                              )}

                              <span className="text-white">{skill.name}</span>
                           </div>
                        ))}
                     </div>
                  </div>

                  <div className="flex mt-5">
                     <Link href={"/about"} className="ml-auto">
                        <Button>Read More</Button>
                     </Link>
                  </div>
               </div>
            </Container>
         </section>
         <section className={"mt-30"}>
            <h3 className={"section-header"}>Featured Projects</h3>
            <div className={"mt-5"}>
               <Container>
                  {projects &&
                     projects.map((item, key) => {
                        if (key > 2) return;
                        return (
                           <div
                              key={key}
                              className={"col-span-4 md-max:col-span-6 sm-max:col-span-12"}
                           >
                              <ProjectCard project={item} />
                           </div>
                        );
                     })}
               </Container>
            </div>

            <div className={"flex items-center justify-center mt-20"}>
               <Link href={"/projects"}>
                  <Button>View all projects</Button>
               </Link>
            </div>
         </section>

         <section className={"mt-30 pb-30"}>
            <h3 className={"section-header"}>Contact</h3>
            <div className={"mt-5 flex flex-col gap-5"}>
               <h1 className={"text-2xl font-bold text-white text-center"}>
                  {home?.contact.title}
                  {/* Let’s build something together. */}
               </h1>
               <p
                  className={
                     "mx-auto font-semibold text-white text-xl text-center w-200 md-max:w-full md-max:p-5 md-max:text-lg"
                  }
               >
                  {home?.contact.desc}

               </p>
            </div>
            <div className={"flex items-center justify-center mt-10 gap-5 flex-wrap"}>
               <Link href={"/contact"}>
                  <Button>Contact</Button>
               </Link>
               <a download href={home.contact.resume}>
                  <Button variant={"secondary"}>Resume</Button>
               </a>
            </div>
            <div className={"mt-10 flex gap-5 justify-center items-center"}>
               <a href={home.contact.links.github}>
                  <FaGithub className={"text-4xl"} height={50} width={50} color={"white"} />
               </a>
               <a href={home.contact.links.telegram}>
                  <FaInstagram className={"text-4xl"} height={50} width={50} color={"white"} />
               </a>
               <a href={home.contact.links.instagram}>
                  <FaTelegram className={"text-4xl"} height={50} width={50} color={"white"} />
               </a>
            </div>
         </section>
      </>
   );
}
