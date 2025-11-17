import Container from "@/components/Container";
// import contact from "@/data/contact.json";
// import ContactForm from "@/components/ContactForm";
import { getJson } from "@/lib/getJson";
import { LinksData } from "@/types/contact";
// import {PortfolioData} from "@/types/about";
import contactJson from "@/data/contact.json";

const Contact = async () => {
   // const contact = await getJson<LinksData>("jsons/contact");
   const contact: LinksData = JSON.parse(JSON.stringify(contactJson))

   return (
      <div>
         <section className={"py-[100px]  "}>
            <h1 className={"text-center text-[25px] text-white"}>About Me</h1>

            <Container>
               <div className={"flex flex-col col-span-12 mt-20 gap-4"}>
                  <h1 className={"text-[25px] text-white"}>Get in Touch</h1>
                  <h3 className={"text-xl text-white"}>
                     Interested in working together? Let’s connect!
                  </h3>
               </div>

               <div className={"flex flex-col col-span-12 mt-20 gap-4"}>
                  <h1 className={"text-xl text-white"}>Contacts</h1>
                  <ul className={"list-disc pl-10"}>
                     {contact.links?.map((item) => {
                        return (
                           <li key={item.url} className={"text-[20px] text-white sm-max:text-sm"}>
                              <div className={"flex gap-4 flex-wrap sm-max:gap-1"}>
                                 <span>{item.name} : </span>
                                 {item.type === "email" && (
                                    <a
                                       href={`mailto:${item.url}`}
                                       className={
                                          "text-[20px] text-white underline sm-max:text-sm truncate "
                                       }
                                    >
                                       {item.url}
                                    </a>
                                 )}
                                 {item.type === "file" && (
                                    <a 
                                       download
                                       href={item.url}
                                       target="_blank"
                                       className={
                                          "text-[20px] text-white underline sm-max:text-sm truncate "
                                       }
                                    >
                                       {item.url}
                                    </a>
                                 )}
                                 {item.type === "link" && (
                                    <a
                                       href={item.url}
                                       target="_blank"
                                       className={
                                          "text-[20px] text-white underline sm-max:text-sm truncate "
                                       }
                                    >
                                       {item.url}
                                    </a>
                                 )}

                                 {item.type === "location" && (
                                    <span
                                       className={
                                          "text-[20px] text-white underline sm-max:text-sm truncate "
                                       }
                                    >
                                       {item.url}
                                    </span>
                                 )}
                              </div>
                           </li>
                        );
                     })}
                  </ul>
               </div>
            </Container>
            {/*<div className={"p-10"}>*/}
            {/*   <ContactForm />*/}
            {/*</div>*/}
         </section>
      </div>
   );
};

export default Contact;
