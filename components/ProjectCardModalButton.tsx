"use client";
import { useModal } from "@/components/ModalContext";

const ProjectCardModalButton = () => {
   const { setActive } = useModal();

   return (
      <div
         onClick={() => setActive(true)}
         className={"text-link underline cursor-pointer select-none"}
      >
         View more
      </div>
   );
};

export default ProjectCardModalButton;
