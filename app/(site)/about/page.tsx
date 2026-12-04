import Container from "@/components/Container";
// import skills from "@/data/skills.json";
// import about from "@/data/aboutPage.json";
import Image from "next/image";
import { TechJson } from "@/types/skills";
import { PortfolioData } from "@/types/about";
import { getJson } from "@/lib/getJson";
import skillsJson from "@/data/skills.json";
import aboutJson from "@/data/aboutPage.json";


const About = async () => {
   // const skills = await getJson<TechJson>("jsons/skills");
   // const about = await getJson<PortfolioData>("jsons/aboutPage");
   const skills: TechJson = JSON.parse(JSON.stringify(skillsJson))
   const about: PortfolioData = JSON.parse(JSON.stringify(aboutJson))

   return (
      <div>
         <section className={"py-[100px]"}>
            <Container>
               <h1 className={"text-center text-[25px] text-white col-span-12"}>About Me</h1>
               <p className={"text-[20px] text-white col-span-12"}>{about?.promo?.title}</p>
               <hr className={"my-10 border-(--color-border) col-span-12"} />
            </Container>
         </section>
         <section>
            <h3 className={"section-header"}>Skills</h3>
            <Container>
               <div className={`relative rounded-[23px] col-span-12 p-15 md-max:p-10 mt-20`}>
                  <div
                     className={`mix-blend-color-dodge bg-gradient-to-r from-[rgba(66,66,66,0.28)] to-[rgba(115,115,115,0.39)]
                    w-full h-full absolute left-0 top-0`}
                  ></div>
                  {Object.entries(skills).map(([key, value], index) => {
                     const border = index !== Object.keys(skills).length - 1 ? "border-b" : "";

                     return (
                        <div key={key} className={"w-full flex sm-max:flex-col"}>
                           <div
                              className={`
                              py-10 px-15 md-max:px-10 md-max:py-10
                              flex items-center text-center justify-center
                              w-[35%] text-white font-bold border-r
                            border-(--color-border) ${border}
                              sm-max:w-full sm-max:border-r-0
                            `}
                           >
                              {key}
                           </div>
                           <div
                              className={`
                              flex gap-3  flex-wrap items-center
                              justify-center w-[65%] ${border}
                            border-(--color-border)
                              sm-max:w-full sm-max:p-10 sm-max:border-b-2
                              `}
                           >
                              {value.map((item, index) => {
                                 return (
                                    <div
                                       key={index}
                                       className="flex gap-2 items-center justify-center
                                             px-[20px] py-[5px] rounded-3xl
                                             border border-(--color-border)
                                             sm-max:gap-1
                                             "
                                    >
                                       {item?.icon && (
                                          <Image
                                             src={item.icon}
                                             alt={item.name}
                                             width={20}
                                             height={20}
                                             priority
                                          />
                                       )}

                                       <span className="text-white">{item.name}</span>
                                    </div>
                                 );
                              })}
                           </div>
                        </div>
                     );
                  })}
               </div>
            </Container>
         </section>
         <section className={"mt-20 pb-20"}>
            <h3 className={"section-header"}>Experience</h3>
            <div className={"mt-20"}>
               <Container>
                  {about?.experiences &&
                     about.experiences.map((item, index) => {
                        return (
                           <div
                              key={index}
                              className={
                                 "sm-max:col-span-12 col-span-6 border border-(--color-border) p-8 rounded-xl  flex flex-col gap-3 "
                              }
                           >
                              <h1 className={"text-xl font-bold text-white"}>{item.place}</h1>
                              <h3 className={"text-lg text-white"}>{item.role}</h3>
                              <ul className={"text-white list-disc ml-5 text-sm"}>
                                 {item.bullets.map((bullet: string, index: number) => {
                                    return <li key={index}>{bullet}</li>;
                                 })}
                              </ul>
                           </div>
                        );
                     })}
               </Container>
            </div>
         </section>
         {!!about?.certificates?.length && (
            <section className={"pb-20"}>
               <h3 className={"section-header"}>Certificates</h3>
               <div className={"mt-20"}>
                  <Container>
                     {about.certificates.map((item, index) => (
                        <div
                           key={index}
                           className={
                              "sm-max:col-span-12 col-span-6 border border-(--color-border) p-8 rounded-xl flex flex-col gap-3"
                           }
                        >
                           <h1 className={"text-xl font-bold text-white"}>{item.title}</h1>
                           <h3 className={"text-lg text-white"}>
                              {item.issuer} · {item.date}
                           </h3>
                           <div className={"flex gap-5 text-(--color-link) underline"}>
                              {item.file && (
                                 <a href={item.file} target={"_blank"} rel={"noopener noreferrer"}>
                                    Certificate (PDF)
                                 </a>
                              )}
                              {item.verifyUrl && (
                                 <a href={item.verifyUrl} target={"_blank"} rel={"noopener noreferrer"}>
                                    Verify
                                 </a>
                              )}
                           </div>
                        </div>
                     ))}
                  </Container>
               </div>
            </section>
         )}
         {!!about?.languages?.length && (
            <section className={"pb-20"}>
               <h3 className={"section-header"}>Languages</h3>
               <div className={"mt-20"}>
                  <Container>
                     {about.languages.map((item, index) => (
                        <div
                           key={index}
                           className={
                              "sm-max:col-span-12 col-span-6 border border-(--color-border) p-8 rounded-xl flex flex-col gap-3"
                           }
                        >
                           <h1 className={"text-xl font-bold text-white"}>{item.name}</h1>
                           <p className={"text-white text-sm"}>{item.level}</p>
                        </div>
                     ))}
                  </Container>
               </div>
            </section>
         )}
      </div>
   );
};

export default About;
