import { Profile } from "../../model/profile";

export const profiles: Profile[] = [
  {
    id: "Pawel_Linek",
    name: "Paweł Linek",
    position: "Prezes i programista",
    image: "/pawel.png",
    stage: "development",
    shortDescription: "Na podstawie Twoich przykładów buduję pierwszą wersję funkcji.",
    longDescription:
      "Ustalamy, jakie zadanie ma wykonać aplikacja i jakie błędy powinna wychwycić. Przygotowuję kod oraz testy i sprawdzam zmiany przed prezentacją.",
    socials: [
      {
        icon: "LinkedIn",
        url: "https://www.linkedin.com/in/paweloslinek/",
      },
      {
        icon: "GitHub",
        url: "https://github.com/pawelos231",
      },
    ],
    contact: {
      email: "pawel@notbyte.com",
      phone: "797477825",
      address: "Zabrze, Poland",
    },
    education: [
      {
        institution: "Politechnika Śląska",
        degree: "Bachelor of Computer Science",
        fieldOfStudy: "Computer Science",
        startDate: new Date("2023-10-01"),
        endDate: null,
      },
      {
        institution: "Zespół Szkół Techniczno-Informatycznych w Gliwicach",
        degree: "High School Diploma",
        fieldOfStudy: "Computer Science",
        startDate: new Date("2019-09-01"),
        endDate: new Date("2023-05-31"),
      },
    ],
    experience: [
      {
        company: "iO Data AS",
        position: "Software Engineer",
        startDate: new Date("2023-10-01"),
        endDate: null,
        description:
          "I work on the frontend and backend of web applications, including the systems that process and analyse data.",
      },
      {
        company: "notByte",
        position: "Chief Executive Officer",
        startDate: new Date("2024-01-01"),
        endDate: null,
        description:
          "I coordinate our development team and set priorities for the products we build.",
      },
      {
        company: "TOLAPTOP.gr (ERASMUS+)",
        position: "Computer hardware service technician",
        startDate: new Date("2022-05-01"),
        endDate: new Date("2022-06-30"),
        description:
          "I diagnosed hardware faults and repaired laptops during an Erasmus+ placement.",
      },
      {
        company: "Centrum Technologii Informatycznej",
        position: "Software Intern",
        startDate: new Date("2022-04-01"),
        endDate: new Date("2022-05-31"),
        description:
          "I worked with React on the frontend and Node.js on the backend.",
      },
      {
        company: "SPIE Energotest",
        position: "Software Intern",
        startDate: new Date("2021-05-01"),
        endDate: new Date("2021-06-30"),
        description:
          "I wrote software for industrial automation and energy efficiency projects and learned how PLCs control industrial equipment.",
      },
    ],
    awards: [
      {
        title: "Motorola Science Cup",
        date: new Date("2022-06-01"),
        years: "2021–2023",
        issuer: "Motorola",
        description: "Three-time finalist in programming, mathematics, physics and astronomy.",
      },
      {
        title: "The Laurel of Science",
        date: new Date("2022-01-10"),
        years: "2021–2022",
        issuer: "City of Gliwice",
        description: "Twice recognised by the mayor of Gliwice for academic achievement.",
      },
      {
        title: "First National IT Championship",
        date: new Date("2022-10-15"),
        issuer: "Poznań Game Arena",
        description: "Second place for knowledge of Linux internals.",
      },
    ],
  },
  {
    id: "Lukasz_Ganczaryk",
    name: "Łukasz Ganczaryk",
    position: "Specjalista ds. mediów społecznościowych i tester",
    image: "/lukasz.png",
    stage: "testing",
    shortDescription: "Sprawdzam, co się dzieje, gdy użytkownik wybierze inną drogę.",
    longDescription:
      "Sprawdzam, co się stanie, gdy ktoś cofnie krok, pominie pole albo kliknie dwa razy. Gdy znajdę błąd, dodajemy test, który wychwyci go w kolejnych wersjach.",
    socials: [
      {
        icon: "LinkedIn",
        url: "https://www.linkedin.com/in/łukasz-ganczaryk-977924242/",
      },
      {
        icon: "GitHub",
        url: "https://github.com/nozowymrozon",
      },
    ],
    contact: {
      email: "lukasz@notbyte.com",
      phone: "736814253",
      address: "Knurow, Poland",
    },
    education: [
      {
        institution: "Politechnika Śląska",
        degree: "Bachelor of Computer Science",
        fieldOfStudy: "Information and Communication Technology",
        startDate: new Date("2023-10-01"),
        endDate: null,
      },
      {
        institution: "Zespół Szkół Techniczno-Informatycznych w Gliwicach",
        degree: "High School Diploma",
        fieldOfStudy: "Computer Science",
        startDate: new Date("2019-09-01"),
        endDate: new Date("2023-05-31"),
      },
    ],
    experience: [
      {
        company: "notByte",
        position: "Social Media Manager",
        startDate: new Date("2024-01-01"),
        endDate: null,
        description:
          "I plan and write social media posts for notByte and test our website.",
      },
      {
        company: "Alfa-System",
        position: "Intern",
        startDate: new Date("2022-04-01"),
        endDate: new Date("2022-05-31"),
        description:
          "I worked with Linux, computer networks and network hardware.",
      },
      {
        company: "PC-Store",
        position: "Intern",
        startDate: new Date("2021-05-01"),
        endDate: new Date("2021-06-30"),
        description:
          "I built PCs, diagnosed hardware problems and repaired and upgraded computers.",
      },
    ],
  },
  {
    id: "Przemyslaw_Szymanski",
    name: "Przemysław Szymański",
    position: "Dyrektor IT i inżynier DevOps",
    image: "/przemek.jpg",
    stage: "release",
    shortDescription: "Automatyzuję wdrożenia i dbam o historię wersji.",
    longDescription:
      "Przygotowuję proces budowania i oznaczania każdej wersji aplikacji. Sprawdzam rezultat i wspólnie z Tobą ustalam termin wdrożenia.",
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
    contact: {
      email: "przemek@notbyte.com",
      address: "Gliwice, Poland",
    },
    education: [
      {
        institution: "University of Information Technology in Katowice (WSTI)",
        degree: "Bachelor of Computer Science",
        fieldOfStudy: "Computer Science",
        startDate: new Date("2023-10-01"),
        endDate: null,
      },
      {
        institution: "Zespół Szkół Techniczno-Informatycznych w Gliwicach",
        degree: "High School Diploma",
        fieldOfStudy: "Computer Science",
        startDate: new Date("2019-09-01"),
        description: "I studied Linux, networking, databases and web development and competed in the Motorola Science Cup and the national IT championship.",
        endDate: new Date("2023-05-31"),
      },
    ],
    experience: [
      {
        company: "Flytronic",
        position: "Software Tester",
        startDate: new Date("2024-03-01"),
        endDate: null,
        description:
          "I test electronic circuits and help build test stations and develop test procedures.",
      },
      {
        company: "notByte",
        position: "Dyrektor IT i inżynier DevOps",
        startDate: new Date("2024-01-01"),
        endDate: null,
        description:
          "I manage our Linux servers, virtual machines and cloud infrastructure.",
      },
      {
        company: "JEST Gliwice",
        position: "System & Network Administrator",
        startDate: new Date("2023-05-01"),
        endDate: new Date("2024-02"),
        description:
          "I managed Windows Server, Active Directory and Azure, and looked after the office network and hardware.",
      },
      {
        company: "alfa-system.pl",
        position: "System & Network Intern",
        startDate: new Date("2022-05-01"),
        endDate: new Date("2022-06-30"),
        description:
          "I configured routers and switches and diagnosed network and fibre connections on site.",
      },
      {
        company: "alfa-system.pl",
        position: "System & Network Administrator Intern",
        startDate: new Date("2021-05-01"),
        endDate: new Date("2021-06-30"),
        description:
          "I maintained Ubuntu servers, checked network services and documented repairs.",
      },
    ],
    awards: [
      {
        title: "First National IT Championship",
        date: new Date("2022-10-15"),
        issuer: "Poznań Game Arena",
        description: "My teammate and I reached the semi-finals in cybersecurity and systems.",
      },
    ],
  },
];
