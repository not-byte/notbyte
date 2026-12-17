import { SmallProfile } from "../../model/profile";

//data present on the main page
export const smallProfiles: SmallProfile[] = [
  {
    id: "Pawel_Linek",
    name: "Paweł",
    socials: [
      {
        icon: "GitHub",
        url: "https://github.com/pawelos231",
      },
      {
        icon: "LinkedIn",
        url: "https://www.linkedin.com/in/paweloslinek/",
      },
    ],
    image: "/pawel.png",
    description:
      "Software engineer with a passion for continuous learning and innovation in the world of IT.",
    position: "CEO, Software engineer",
  },
  {
    id: "Przemyslaw_Szymanski",
    name: "Przemysław",
    socials: [
      {
        icon: "GitHub",
        url: "https://github.com/botprzemek",
      },
      {
        icon: "LinkedIn",
        url: "https://www.linkedin.com/in/botprzemek",
      },
    ],
    image: "/przemek.jpg",
    description:
      "A DevOps engineer, responsible for managing our Linux infrastructure using VMWare and Proxmox on Oracle Cloud.",
    position: "CIO, DevOps Engineer",
  },
  {
    id: "Lukasz_Ganczaryk",
    name: "Łukasz",
    socials: [
      {
        icon: "GitHub",
        url: "https://github.com/nozowymrozon",
      },
      {
        icon: "LinkedIn",
        url: "https://www.linkedin.com/in/łukasz-ganczaryk-977924242/",
      },
    ],
    image: "/lukasz.png",
    description:
      "Social media manager and software tester, dedicated to making sure everything runs smoothly.",
    position: "Social media manager, tester",
  },
];
