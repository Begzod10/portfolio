"use client";
import { createContext, ReactNode, useContext, useState } from "react";

type ModalContextType = {
   active: boolean;
   setActive: React.Dispatch<React.SetStateAction<boolean>>;
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);

function ModalProvider({ children }: { children: ReactNode }) {
   const [active, setActive] = useState(false);

   return <ModalContext.Provider value={{ active, setActive }}>{children}</ModalContext.Provider>;
}

function useModal() {
   const context = useContext(ModalContext);
   if (!context) {
      throw new Error("useModal must be used inside ModalProvider");
   }
   return context;
}

export { useModal, ModalProvider };
