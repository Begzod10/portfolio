import Image from "next/image";
import { ModalProvider } from "@/components/ModalContext";
import ProjectCardModalButton from "@/components/ProjectCardModalButton";
import { ProjectModal } from "@/components/ProjectModal";
import { Project } from "@/types/projects";

export const ProjectCard = ({ project }: { project: Project }) => {
   const { title, description, tags, mainImage } = project;

   return (
      <ModalProvider>
         <div className={"w-full border border-(--color-border) flex flex-col"}>
            <div className={"w-full h-[200px] relative"}>
               <Image fill objectFit={"cover"} src={mainImage} alt={""} />
            </div>
            <div className={"flex flex-col w-full p-5 gap-4"}>
               <h1 className={"text-white text-[18px]"}>{title}</h1>
               <div className={"flex flex-wrap gap-2"}>
                  {tags?.length &&
                     tags.map((item, index) => {
                        return (
                           <span
                              key={index}
                              className="py-[5px] px-[20px] rounded-full border border-(--color-link) text-white text-[12px] font-semibold"
                           >
                              {item}
                           </span>
                        );
                     })}
               </div>
               <p className={"text-white"}>{description}</p>
               <ProjectCardModalButton />
               <ProjectModal project={project} />
            </div>
         </div>
      </ModalProvider>
   );
};
