"use client";

import Container from "@/components/Container";
import NavLink from "@/components/NavLink";
import { IoMdMenu } from "react-icons/io";
import { FaSkullCrossbones } from "react-icons/fa";
import { useState } from "react";

const options = [
   {
      name: "Home",
      link: "/",
   },
   {
      name: "About",
      link: "/about",
   },
   {
      name: "Projects",
      link: "/projects",
   },
   {
      name: "Contact",
      link: "/contact",
   },
];

const Header = () => {
   const [active, setActive] = useState<boolean>(false);

   const activeClass = active ? `opacity-100 visible` : `opacity-0 invisible`;

   return (
      <header className={""}>
         <nav
            className={"md-max:hidden w-full fixed top-0 left-0 z-100 bg-(--color-background)/76  "}
         >
            <Container>
               <ul className={"flex items-center h-[100px] gap-[60px] col-span-12 "}>
                  {options.map((item, index) => {
                     return (
                        <li key={index} className={"text-(--color-secondary-text)"}>
                           <NavLink activeClassName={"text-(--color-link-active)"} href={item.link}>
                              {item.name}
                           </NavLink>
                        </li>
                     );
                  })}
               </ul>
            </Container>
         </nav>

         <div className={"hidden w-full md-max:block"}>
            <Container>
               <div
                  className={
                     "p-5 col-span-12 w-full flex items-center justify-end fixed right-0 top-0 z-101 bg-(--color-background)/76"
                  }
               >
                  {!active ? (
                     <IoMdMenu onClick={() => setActive(true)} className={"text-white w-10 h-10"} />
                  ) : (
                     <FaSkullCrossbones
                        onClick={() => setActive(false)}
                        className={"text-white w-10 h-10"}
                     />
                  )}
               </div>
            </Container>

            <div
               className={`w-[100vw] h-[100vh] bg-black/70 fixed top-0 left-0 z-100 backdrop-blur-md flex items-center justify-center ${activeClass}`}
            >
               <ul className={"flex flex-col gap-[60px]"}>
                  {options.map((item, index) => {
                     return (
                        <li key={index} className={"text-(--color-secondary-text) font-bold"}>
                           <NavLink activeClassName={"text-(--color-link-active)"} href={item.link}>
                              {item.name}
                           </NavLink>
                        </li>
                     );
                  })}
               </ul>
            </div>
         </div>
      </header>
   );
};

export default Header;
