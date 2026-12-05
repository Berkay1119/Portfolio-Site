/*
  Portfolio content.
  To add a project, copy one entry in PROJECTS and edit it.
  category: "games" | "tools" | "jams"
  Text fields may contain <strong> for emphasis.
*/

window.PROFILE = {
  name: "Berkay Karakaya",
  role: "Software Engineer",
  about: [
    "Greetings! I'm Berkay, a passionate game developer and enthusiast with a love for all kinds of games. Beyond video gaming, I immerse myself in tabletop games, particularly roleplaying games like D&amp;D and Pathfinder, among others. Board games are also a significant part of my gaming repertoire.",
    "My primary goal is to craft enjoyable experiences for players and developers. Throughout my journey, I have actively contributed to various teams, predominantly in the role of a software engineer. My focus lies in creating robust systems and implementing them in a clear and maintainable manner. Let's bring great gaming experiences to life!"
  ],
  photo: "img/portfolio-me-1.png",
  email: "berkay11karakaya@gmail.com",
  resume: "https://drive.google.com/file/d/1YhgMdEXVyT795FBVDmU8KCdOeiaaVuJb/view?usp=sharing",
  linkedin: "https://www.linkedin.com/in/berkay-karakaya/",
  github: "https://github.com/Berkay1119"
};

window.PROJECTS = [
  {
    id: "space-waves",
    title: "Space Waves Mobile",
    category: "games",
    company: "CrazyGames",
    summary: "Live ops for a licensed arcade game on iOS and Android: remote-configurable systems and A/B testing.",
    tags: ["Live ops", "A/B testing", "iOS", "Android"],
    links: [{ label: "App Store", url: "https://apps.apple.com/us/app/space-waves-crazygames/id6748645552" }],
    images: ["img/space-waves-1.jpg", "img/space-waves-2.jpg", "img/space-waves-3.jpg"],
    about: [
      "Space Waves is a fast-paced arcade game where the player steers an arrow through narrow, obstacle-filled corridors. It is a licensed game, and CrazyGames supported its live operations on mobile, both from a game design and a development point of view."
    ],
    contributions: [
      "I was the <strong>live ops developer</strong> of the game. I built different <strong>remote configurable systems</strong> on top of the original game, such as economy experiments, IAP offers, different ATT placements and an adaptive version for portrait mode. These systems made it possible to run A/B tests and change the game without new releases. I also kept the game's builds on other web platforms up to date.",
      "I ran the <strong>A/B experiments</strong> and made the game UA friendly. The game was optimized according to UA results and how players reacted to each test. I evaluated and logged the results of each experiment, and decided the next steps for the game based on them."
    ]
  },
  {
    id: "publishing-web-sdk",
    title: "Publishing Web SDK",
    category: "tools",
    company: "CrazyGames",
    summary: "A modular JavaScript SDK that lets one web build run on several web platforms.",
    tags: ["TypeScript", "C#", "Unity", "SDK"],
    links: [],
    images: [],
    about: [
      "The Publishing Web SDK is a JavaScript SDK used by all games built on WebGL. Since it is a JavaScript SDK, it is not tied to Unity or any other engine: any web game can integrate it. It is modular and lets a single web build run on several web platforms. Each platform is a module behind a shared interface, so the game code stays the same."
    ],
    contributions: [
      "I started this initiative and built the SDK in <strong>TypeScript</strong>. I integrated each platform connection and simplified ad requests and IAP payments for the developers using it. I also wrote a <strong>Unity wrapper</strong> in C#, so Unity games can use the SDK without touching JavaScript.",
      "I structured the documentation, worked with the developers integrating the SDK to understand their issues, and fixed them in later updates."
    ]
  },
  {
    id: "mobile-publishing-sdk",
    title: "Mobile Publishing SDK",
    category: "tools",
    company: "CrazyGames",
    summary: "A ready-to-use Unity tech stack and key-delivery backend for taking WebGL games to mobile.",
    tags: ["Unity", "C#", "Backend", "SDK"],
    links: [],
    images: [],
    about: [
      "The Mobile Publishing SDK makes it easier to take a WebGL game to mobile. It is a ready-to-use Unity tech stack that includes <strong>MAX, Adjust, Firebase and GameAnalytics</strong>, so developers can focus on their game instead of the integrations. The SDK is used by games that want to launch on mobile, including the successful Ragdoll Archers."
    ],
    contributions: [
      "I started this initiative and built the SDK from the ground up. I also built the <strong>backend</strong> that delivers each game's required keys from the server directly into Unity, so developers don't have to set them up by hand. I structured the documentation, worked with the developers integrating the SDK to understand their issues, and fixed them in later updates."
    ]
  },
  {
    id: "brewed-horizons",
    title: "Brewed Horizons",
    category: "games",
    company: "Chroma Game Studios",
    summary: "A crafting and management game about brewing drinks and ferrying islanders home.",
    tags: ["Crafting", "Management", "PC"],
    links: [{ label: "Steam", url: "https://store.steampowered.com/app/2911630/Brewed_Horizons/" }],
    images: ["img/brewed-2.jpg", "img/brewed-1.jpg", "img/brewed-3.jpg"],
    about: [
      "Brewed Horizons is being developed by my friend Aslı and me. It is a crafting and management game. The player should uncover special recipes, brew drinks, serve them and transport islanders to their destinations to gather pieces of her memory. Only then can Brewed Horizons go back to its time of peace and quiet."
    ],
    contributions: [
      "I am the sole developer for the project, responsible for implementing key features such as the furniture placement system, save system, brewing system, and more. Additionally, I actively contribute to design decisions and their execution."
    ]
  },
  {
    id: "match-colordom",
    title: "Match ColorDom!",
    category: "games",
    company: "RoofTop Games",
    summary: "A mobile puzzle game about clearing the board by matching colored tiles.",
    tags: ["Unity", "C#", "Puzzle", "iOS"],
    links: [{ label: "App Store", url: "https://apps.apple.com/tr/app/match-colordom/id6473776355?l=tr" }],
    images: ["img/ss1-1.png", "img/ss-2.png", "img/ss-3.png"],
    about: [
      "Match ColorDom! is a puzzle game for mobile users. The goal of the player is to clear the area using the tiles deck. When the player matches the color, the matched tile comes to the hand of the player."
    ],
    contributions: [
      "I was the only developer on this project. I planned and implemented the software in the direction of game design that had been made beforehand. The closed and open tiles are determined at the initial phase of each level. This initialization procedure makes the game more designer-friendly.",
      "I also programmed level design tools to randomize and control the tile colors. This made the design process more efficient. Additionally, I created a program that makes random decks according to the content of the level."
    ]
  },
  {
    id: "split-3d",
    title: "Split 3D!",
    category: "games",
    company: "Two Page Games",
    summary: "A mobile puzzle game where you draw borders around tiles of one color.",
    tags: ["Unity", "C#", "Puzzle", "iOS"],
    links: [{ label: "App Store", url: "https://apps.apple.com/tr/app/split-3d/id6452014012" }],
    images: ["img/ss2-1.png", "img/ss1-2.png", "img/ss3-1.png"],
    about: [
      "Split 3D! is a puzzle game for mobile users. The goal of the player is to clear the area by drawing a border around all the tiles of one color. When there is only one color left in the area, the level is completed."
    ],
    contributions: [
      "I did all the programming for this game except input handling. Smooth input handling was a tough problem and I consulted my supervisor about that one. We implemented it together. I used an algorithm that was <strong>inspired by Go</strong>, an ancient board game, in order to determine whether the line was correct or not.",
      "I used the Dreamteck Splines tool for the first time in this game. Learning, adjusting, and implementing this tool was fun. The game designer used a tool developed for use in such tile-based games. The first game that I created the tool for was Unwind, another game we developed."
    ]
  },
  {
    id: "slide-and-deliver",
    title: "Slide & Deliver",
    category: "games",
    company: "Two Page Games",
    summary: "A mobile puzzle game about sliding islands to build mail delivery routes.",
    tags: ["Unity", "C#", "Puzzle", "iOS"],
    links: [{ label: "App Store", url: "https://apps.apple.com/tr/app/slide-deliver/id6451048322" }],
    images: ["img/ss2-2.png", "img/ss1-3.png", "img/ss3-2.png"],
    about: [
      "Slide &amp; Deliver is a puzzle game for mobile users. The goal of the player is to create paths for delivering the mail by sliding the islands. When all of the houses get their mail, the level is completed."
    ],
    contributions: [
      "I did all the programming for this game. I used the <strong>Breadth-First Search algorithm</strong>, and it was reusable. Thanks to this, the same script could be easily applied if other games needed pathfinding. I also adjusted the tool that I developed for tile-based games previously for this game's needs."
    ]
  },
  {
    id: "parking-space",
    title: "Parking Space!",
    category: "games",
    company: "Two Page Games",
    summary: "A timed puzzle game about parking cars before it's too late.",
    tags: ["Unity", "C#", "Puzzle", "iOS"],
    links: [{ label: "App Store", url: "https://apps.apple.com/tr/app/parking-space/id6450198131" }],
    images: ["img/ss2-3.png", "img/ss1-4.png", "img/ss3-3.png"],
    about: [
      "Parking Space! is a puzzle game with time constraints. The player should move the vehicle to an empty space; otherwise, BOOM! Vehicles remain in their spots until their waiting time is over and then drive away. When all vehicles are placed and driven away, the level is completed."
    ],
    contributions: [
      "I did all the programming for this game. I applied <strong>vertex displacement</strong> for the first time. The displacement was applied to the car in the parking area to give a stopping effect. The result of vertex displacement led us to smooth and beautiful feedback."
    ]
  },
  {
    id: "unwind",
    title: "Unwind!",
    category: "games",
    company: "Two Page Games",
    summary: "A mobile puzzle game about guiding a ball of wool to the finish line.",
    tags: ["Unity", "C#", "Puzzle", "iOS"],
    links: [{ label: "App Store", url: "https://apps.apple.com/tr/app/unwind/id6449483203" }],
    images: ["img/ss1-5.png", "img/ss2-4.png", "img/ss3-4.png"],
    about: [
      "Unwind! is a puzzle game for mobile devices. The player moves the ball of wool towards the finish line. However, there are several special tiles to utilize or obstacles to overcome."
    ],
    contributions: [
      "I did all the programming for this game. I used the ObiRope tool for the first time. It was difficult to get the exact outcome from the tool; however, it was fun to take that challenge and create a game out of it. I created a map-creating tool for this game; other games also used that tool for map creation and design process."
    ]
  },
  {
    id: "hexoria",
    title: "Hexoria",
    category: "games",
    company: "Two Page Games",
    summary: "A roguelike deck-builder about a cult student on the path to mastery.",
    tags: ["Roguelike", "Deck-building", "PC"],
    links: [{ label: "Steam", url: "https://store.steampowered.com/app/2345030/Hexoria/" }],
    images: ["img/ss2-5.png", "img/ss1-6.png", "img/ss3-5.png"],
    about: [
      "Hexoria is not a published project; however, I gained remarkable experience and learnings from it. Hexoria is a rogue-like, deck-building game. The player is a cult student who faces a series of challenges to become a master."
    ],
    contributions: [
      "I built an infrastructure for designers and other developers. The system and every other component have been tested by unit tests. I also had a chance to get some game design experience from it. I utilized my board game passion and knowledge for this game's design. It was very fun to work on such a project."
    ]
  },
  {
    id: "lemonade-party",
    title: "Lemonade Party",
    category: "games",
    company: "Two Page Games",
    summary: "An arcade-idle game about growing a lemonade business.",
    tags: ["Unity", "C#", "Arcade idle", "iOS"],
    links: [{ label: "App Store", url: "https://apps.apple.com/tr/app/lemonade-party/id6446163957" }],
    images: ["img/lemonade-1.png", "img/lemonade-2.png", "img/lemonade-3.png"],
    about: [
      "Lemonade Party is an arcade-idle game. The player is the owner of a lemonade store. Players collect fruits, squeeze juice out of them, sell them and recruit more workers to grow their businesses."
    ],
    contributions: [
      "Lemonade Party is the first professional game that I was involved in as a game developer. It was a great start to my exciting journey. I programmed mainly the store part of the game. In addition to that, I worked with my supervisor on the exploration part of the game.",
      "Finally, we updated the game to add more levels and content. This created a problem for the money: it exceeded the integer boundary. Therefore, I implemented a system to hold the money data as an exponent and coefficient."
    ]
  },
  {
    id: "kat-vs-kat",
    title: "KAT vs KAT",
    category: "jams",
    company: "",
    contributors: "Ahmet Arif Acıduman, Alara Çiloğlu, Aslı Gençtürk",
    summary: "A four-versus-four action-strategy game played on Arduino buttons. Won the jam.",
    tags: ["Arduino", "Multiplayer", "Jam winner"],
    links: [{ label: "GitHub", url: "https://github.com/Berkay1119/2023InfiniaKargaJam" }],
    images: ["img/image-6-1.png"],
    about: [
      "Kat vs Kat is a multiplayer action-strategy game. Each team consists of four players. Each player will take a button that is connected to an Arduino board. Each member of the team takes one direction to move and one special ability slot. Because we lacked the hardware, we implemented the second team via keyboard. Teams try to collect coins while preventing the other team from collecting coins. There is a time limit; when it finishes, the team that has the most coins wins.",
      "At the end of the jam, Kat vs. Kat was declared the winner."
    ],
    contributions: [
      "Arif and I participated as game developers. Alara and Aslı did the art pieces and made design decisions. We hadn't worked with an Arduino board before this jam. I tried to figure it out first to create separate input handling. After solving that issue, we planned the software system and implemented it.",
      "The time limit was almost 30 hours for this game. We did our best, and we are happy with the outcome."
    ]
  },
  {
    id: "terraform-for-sirius",
    title: "Terraform for Sirius",
    category: "jams",
    company: "",
    contributors: "Ahmet Bahadır Yücel, Aslı Gençtürk",
    summary: "A city-builder about growing a colony with the light of Sirius.",
    tags: ["City builder", "Hex map", "Resource management"],
    links: [{ label: "GitHub", url: "https://github.com/Berkay1119/TerraformForSirius" }],
    images: ["img/ss-1.png"],
    about: [
      "Terraform for Sirius is a city-builder game. Resource management is the main mechanic of the game. The player should grow the city by utilizing the light coming from the star Sirius."
    ],
    contributions: []
  }
];

window.EXPERIENCE = [
  {
    role: "Software Engineer",
    company: "CrazyGames",
    dates: "2025 – Present",
    text: "Web and mobile publishing SDKs, publishing support for partner studios, and live ops for mobile games."
  },
  {
    role: "Part-Time Game Developer",
    company: "LTN Yazılım ve Elektronik",
    dates: "2024 – 2025",
    text: "Technical foundations for puzzle games with gamebra.in and Lion Studios, and two mobile games in Unity."
  },
  {
    role: "Software Engineering Intern",
    company: "TaleWorlds Entertainment",
    dates: "Aug – Oct 2024",
    text: "Built a Visual Studio extension that enforces C# coding conventions across the team."
  },
  {
    role: "Part-Time Game Developer",
    company: "Two Page Games",
    dates: "2022 – 2023",
    text: "Five mobile games published with Zynga and Rollic, and the PC project Hexoria."
  },
  {
    role: "Co-founder · PM, Designer & Developer",
    company: "Talaria Games",
    dates: "2021 – 2022",
    text: "Co-founded a game development startup; led project management and built game prototypes."
  }
];

window.EDUCATION = [
  { degree: "Computer Engineering", school: "Hacettepe University", dates: "2022 – 2025" }
];
