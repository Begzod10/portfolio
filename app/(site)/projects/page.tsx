import Container from "@/components/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { getJson } from "@/lib/getJson";
import { Project } from "@/types/projects";
import projectsJson from "@/data/projects.json";

const Projects = async () => {
   // const projects = await getJson<Project[]>("jsons/projects");
   const projects: Project[] = JSON.parse(JSON.stringify(projectsJson))

   return (
      <div>
         <section className={"py-[100px]  "}>
            <h1 className={"text-center text-[25px] text-white col-span-12"}>Projects</h1>
            <div className={"mt-10"}>
               <Container>
                  {projects.map((item, key) => {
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
         </section>
      </div>
   );
};

export default Projects;
