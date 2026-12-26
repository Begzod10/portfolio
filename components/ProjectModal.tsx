import Modal from "@/components/Modal";
import Image from "next/image";
import HorizontalScroll from "@/components/HorizontalScroll";
import { Project } from "@/types/projects";

export const ProjectModal = ({ project }: { project: Project }) => {
   const { title, description, images, tags, bullets, links, tech } = project;

   return (
      <Modal>
         <div className={"w-[90vw] min-h-[80vh] flex flex-col gap-10 p-4"}>
            <h1 className={"text-xl font-bold text-white"}>{title}</h1>
            {images.length > 0 && (
            <HorizontalScroll
               className={`
               [scroll-behavior:auto]
               select-none
               touch-pan-x
               flex gap-5 overflow-auto py-10
               [&::-webkit-scrollbar]:h-2
               [&::-webkit-scrollbar-track]:bg-transparent
             [&::-webkit-scrollbar-thumb]:bg-white
               scrollbar-thin scrollbar-track-white scrollbar-thumb-transparent

            `}
            >
               {images.map((item) => {
                  const portrait = item.w && item.h && item.h > item.w;
                  return (
                     <div key={item.src} className={`relative shrink-0 ${portrait ? "w-50 h-100" : "w-100 max-w-full h-50"}`}>
                        <Image
                           fill
                           sizes={portrait ? "200px" : "400px"}
                           className={item.w && item.h ? "object-contain" : "object-cover"}
                           src={item.src}
                           alt={item.alt}
                        />
                     </div>
                  );
               })}
            </HorizontalScroll>
            )}

            <p className={"text-white text-[20px]"}>{description}</p>

            <hr className={"text-(--color-border)"} />

            <div className={"flex flex-wrap gap-2"}>
               {tags?.length &&
                  tags.map((item) => {
                     return (
                        <span
                           key={item}
                           className="py-[5px] px-[20px] rounded-full border border-(--color-link) text-white text-[16px] font-semibold"
                        >
                           {item}
                        </span>
                     );
                  })}
            </div>

            <hr className={"text-(--color-border)"} />

            <ul className={"text-white list-disc ml-10"}>
               {bullets?.length &&
                  bullets.map((item) => {
                     return <li key={item}>{item}</li>;
                  })}
            </ul>

            <hr className={"text-(--color-border)"} />
            <div className="flex flex-col gap-4 mt-6">
               {tech &&
                  Object.entries(tech).length &&
                  Object.entries(tech).map(([section, items]: [string, string[]]) => (
                     <div key={section}>
                        <h3 className="text-white font-semibold capitalize mb-2">{section}</h3>
                        <div className="flex flex-wrap gap-2">
                           {items?.map((t, index) => (
                              <span
                                 key={index}
                                 className="px-4 py-1 text-sm rounded-full border border-[--color-link] text-white"
                              >
                                 {t}
                              </span>
                           ))}
                        </div>
                     </div>
                  ))}
            </div>

            <hr className={"text-(--color-border)"} />
            <div
               className={
                  "flex gap-5 items-center justify-start text-(--color-link) underline cursor-pointer select-none"
               }
            >
               {links &&
                  Object.entries(links).length &&
                  Object.entries(links).map(([name, url]) => (
                     <a href={url} key={url}>
                        {name}
                     </a>
                  ))}
            </div>
         </div>
      </Modal>
   );
};
