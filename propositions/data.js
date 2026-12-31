/* Contenu du site (copie exacte de index.html) partagé par les trois propositions */
const LINKS = { email:"karlrichard0123@gmail.com", linkedin:"https://www.linkedin.com/in/karl-richard-649626336/", github:"https://github.com/k-richard0123", cv_fr:"cv/CV_Karl_Richard_FR.pdf", cv_en:"cv/CV_Karl_Richard_EN.pdf" };
/* Photos : déposer les fichiers dans img/ puis remplir les chemins. SHOW_SLOTS=false avant la mise en ligne. */
const SHOW_SLOTS = false;
const PORTRAIT = "img/karl.jpg";
const PHOTOS = {                /* ex. sstv:[{src:"img/sstv-1.jpg", fr:"La carte Nexys 4 reliée à l'écran", en:"The Nexys 4 board wired to the screen"}] */
  sstv:[{src:"img/sstv-recue.jpg",fr:"Une image couleur (Robot 36, 320 × 240) reçue par notre carte à partir du son",en:"A colour image (Robot 36, 320 × 240) received by our board from the sound"},{src:"img/sstv-envoyee.jpg",fr:"La même image avant l'envoi, pour comparer",en:"The same image before sending, for comparison"},{src:"img/sstv-robot8.jpg",fr:"Une image en niveaux de gris (Robot 8, 160 × 120) reçue par la carte en 8 secondes",en:"A greyscale image (Robot 8, 160 × 120) received by the board in 8 seconds"},{src:"img/sstv-archi.jpg",fr:"L'architecture, du micro à l'écran : écouter, décoder, afficher",en:"The architecture, from microphone to screen: listen, decode, display (labels in French)"},{src:"img/sstv-simulation.jpg",fr:"Simulation d'une ligne en dégradé, du son au pixel : moins de 2 niveaux d'erreur moyenne sur 255",en:"Simulation of one gradient line, from sound to pixel: average error below 2 levels out of 255 (labels in French)"}], esp32:[],
  uv:[{src:"img/uv-carte.jpg",fr:"La carte terminée, reliée à son panneau solaire",en:"The finished board, connected to its solar panel"},{src:"img/uv-dessus.jpg",fr:"Vue de dessus : la barre de 10 LED, le bouton de mesure, le bargraphe LM3914 et l'AOP LMC6482",en:"Top view: the 10-LED bar, the measurement button, the LM3914 bar graph driver and the LMC6482 op-amp"},{src:"img/uv-detail.jpg",fr:"Gros plan sur le circuit imprimé, réalisé à l'école",en:"Close-up of the PCB, made at school"}],
  enseirb:[{src:"img/enseirb-schema.jpg",fr:"Schéma sous Proteus d'un amplificateur : AOP TL071 suivi d'un étage push-pull à MOSFET (mars 2026)",en:"Proteus schematic of an amplifier: TL071 op-amp driving a MOSFET push-pull stage (March 2026)"},{src:"img/enseirb-pcb.jpg",fr:"Le routage du circuit imprimé correspondant, sous Proteus",en:"Routing the matching PCB in Proteus"}],
  tipe:[{src:"img/tipe-montage.jpg",fr:"Le montage final : haut-parleur et cylindre vibrant, stroboscope et lentilles de projection",en:"The final setup: loudspeaker and vibrating cylinder, strobe and projection lenses"},{src:"img/tipe-bulle.jpg",fr:"Une bulle d'air qui coule dans le glycérol coloré en bleu",en:"An air bubble sinking in blue-dyed glycerol"}],
  map:[{src:"img/carte.jpg",fr:"La carte en ligne : regroupement des élèves par ville et filtres à droite",en:"The live map: students grouped by city, filters on the right"}],
  vuf:[{src:"img/vuf-carte.jpg",fr:"La carte STM32 qui pilote les vélos : bus CAN, freinage, éclairage et clignotants",en:"The STM32 board that controls the bikes: CAN bus, brakes, lights and indicators"},{src:"img/vuf-atelier.jpg",fr:"Un châssis de vélo cargo en cours de montage, à l'atelier",en:"A cargo bike chassis being assembled in the workshop"},{src:"img/vuf-kitting.jpg",fr:"Un kit de moyeux et de pignons préparé au poste de kitting",en:"A hub and sprocket kit prepared at the kitting station"}]
};
const WANT = {
  sstv:{fr:["La carte Nexys 4 reliée à l'écran, avec une image décodée affichée","Une capture de Vivado ou d'une simulation (chronogrammes)","Le schéma de l'architecture en 4 étages"],en:["The Nexys 4 board wired to the screen, showing a decoded image","A Vivado or simulation screenshot (waveforms)","The 4-stage architecture diagram"]},
  uv:{fr:["Le circuit monté ou le PCB, LED allumées","La capture du schéma Proteus","Toi en train de mesurer dehors, face au soleil"],en:["The assembled circuit or PCB, LEDs on","The Proteus schematic screenshot","You measuring outdoors, facing the sun"]},
  esp32:{fr:["Le montage ESP32 et les capteurs sur la table","Le boîtier installé dans le jardin","Un graphique des mesures enregistrées"],en:["The ESP32 and sensors on the bench","The enclosure installed in the garden","A chart of the logged measurements"]},
  map:{fr:["Une capture de la carte avec les filtres ouverts","Une capture sur téléphone"],en:["A screenshot of the map with the filters open","A phone screenshot"]},
  vuf:{fr:["Toi à l'atelier ou un vélo cargo VUF que tu as monté"],en:["You in the workshop, or a VUF cargo bike you assembled"]},
  bde:{fr:["Une photo de l'équipe du BDE ou d'un événement que tu as organisé"],en:["A photo of the BDE team or an event you organised"]}
};

const ART = {
  sstv:`<svg viewBox="0 0 300 130"><path class="wm flow" d="M10 65 q12 -40 24 0 t24 0 t24 0 t24 0"/><path class="ln" d="M110 65 H140"/><rect class="fs" x="140" y="35" width="56" height="60" rx="8"/><path class="ln" d="M152 50 h32 M152 65 h32 M152 80 h32"/><circle class="fl blink" cx="186" cy="88" r="2.5"/><path class="ln" d="M196 65 H222"/><rect class="fs" x="222" y="22" width="70" height="86" rx="6"/>${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect class="px ${(r+c)%3?'fl':'fw'}" style="--d:${(r*4+c)*70}ms;--o:${(.35+((r*4+c)%5)/7).toFixed(2)}" x="${231+c*13}" y="${32+r*17}" width="11" height="15"/>`).join('')).join('')}</svg>`,
  uv:`<svg viewBox="0 0 300 130"><g class="sun"><circle class="fw" cx="44" cy="44" r="18"/><g class="rays">${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<path class="wm" d="M${(44+26*Math.cos(r)).toFixed(1)} ${(44+26*Math.sin(r)).toFixed(1)} L${(44+34*Math.cos(r)).toFixed(1)} ${(44+34*Math.sin(r)).toFixed(1)}"/>`}).join('')}</g></g><path class="ln" d="M70 70 L104 92 H130"/><circle class="fw photon" r="3"><animateMotion dur="2.4s" repeatCount="indefinite" path="M70 70 L104 92 H130"/></circle><rect class="fs" x="130" y="76" width="38" height="32" rx="6"/><path class="ln" d="M168 92 H186"/>${Array.from({length:10},(_,i)=>`<rect class="bar ${i==6?'fw':'fl'}" style="--d:${i*80}ms;--o:${i<=6?1:.22}" x="${188+i*10.5}" y="${108-(i+1)*7.5}" width="8" height="${(i+1)*7.5}" rx="2"/>`).join('')}</svg>`,
  esp32:`<svg viewBox="0 0 300 130"><path class="wm" d="M20 110 H280"/><g class="plant"><path class="ln" d="M70 110 V70 M70 84 q-22 -6 -26 -28 q22 2 26 24 M70 76 q18 -10 22 -30 q-20 4 -22 26"/></g><path class="ln" d="M120 110 V80 M132 110 V80"/><rect class="fs" x="112" y="52" width="28" height="30" rx="4"/><path class="ln" d="M140 66 H178"/><circle class="fw" r="3"><animateMotion dur="1.8s" repeatCount="indefinite" path="M140 66 H178"/></circle><rect class="fs" x="178" y="40" width="64" height="52" rx="6"/><rect class="fl chip" x="194" y="54" width="32" height="24" rx="3"/>${[0,1,2,3].map(i=>`<path class="ln" d="M${188+i*14} 40 v-8 M${188+i*14} 92 v8"/>`).join('')}<circle class="fw blink" cx="234" cy="47" r="2.5"/></svg>`,
  map:`<svg viewBox="0 0 300 130"><path class="fs" d="M30 30 L100 18 L190 34 L270 20 V104 L190 118 L100 102 L30 114 Z"/><path class="ln" d="M100 18 V102 M190 34 V118" opacity=".35"/><path class="wm route" d="M70 62 Q100 40 132 52 T222 58"/>${[[70,62,1],[132,52,0],[160,82,0],[222,58,1],[248,90,0]].map(([x,y,w],k)=>`<g class="pin" style="--d:${k*120}ms"><path class="${w?'fw':'fl'}" d="M${x} ${y} c-9 -10 -9 -22 0 -22 s9 12 0 22z"/><circle cx="${x}" cy="${y-14}" r="3" style="fill:var(--panel)"/></g>`).join('')}</svg>`
};

const PROJECTS = [
 {id:"sstv", art:"sstv", status:null,
  fr:{t:"Décodeur SSTV vers VGA", s:"Une image transmise sous forme de son, décodée en temps réel sur FPGA puis affichée sur un écran VGA.", ctx:"FPGA, VHDL · 2026",
      d:["Architecture en quatre étages : démodulation audio, contrôle et synchronisation, mémoire vidéo dual-port, contrôleur VGA.","Machine à états qui détecte les tops de synchronisation à 1200 Hz et calcule l'adresse de chaque pixel.","Image de 320 × 240 pixels codés sur 8 bits, adresse mémoire sur 17 bits, horloge à 100 MHz.","Entrée audio par un module Pmod ; le numéro de ligne s'affiche sur les LED et l'afficheur 7 segments."]},
  en:{t:"SSTV to VGA decoder", s:"An image sent as sound, decoded in real time on an FPGA and shown on a VGA screen.", ctx:"FPGA, VHDL · 2026",
      d:["Four-stage architecture: audio demodulation, control and synchronisation, dual-port video RAM, VGA controller.","State machine that detects the 1200 Hz sync pulses and computes each pixel's address.","320 × 240 image with 8-bit pixels, 17-bit memory address, 100 MHz clock.","Audio input through a Pmod module; the line number is shown on LEDs and the 7-segment display."]},
  tags:["VHDL","Xilinx Vivado","Nexys 4","FSM","VGA"]},
 {id:"uv", art:"uv", status:null,
  fr:{t:"Indicateur d'indice UV solaire", s:"Un détecteur analogique, sans microcontrôleur, alimenté par un petit panneau solaire, qui affiche l'indice UV sur une barre de 10 LED.", ctx:"Projet d'électronique analogique, ENSEIRB-MATMECA · 2026",
      d:["Photodiode UV-B suivie d'un amplificateur à transimpédance et d'un étage de gain (AOP LMC6482).","Bargraphe LM3914 en mode point, seuils réglés sur l'indice UV réel (indices 2 à 11).","Panneau photovoltaïque et supercondensateur ; un bouton alimente la mesure pendant 5 secondes pour économiser l'énergie.","Schéma et simulation sous Proteus, circuit imprimé réalisé à l'école, budget de 30 € par groupe."]},
  en:{t:"Solar-powered UV index meter", s:"An analog detector with no microcontroller, powered by a small solar panel, that shows the UV index on a 10-LED bar.", ctx:"Analog electronics project, ENSEIRB-MATMECA · 2026",
      d:["UV-B photodiode followed by a transimpedance amplifier and a gain stage (LMC6482 op-amp).","LM3914 bar graph in dot mode, thresholds set to the real-world UV index (2 to 11).","Solar panel and supercapacitor; a push button powers the measurement for 5 seconds to save energy.","Schematic and simulation in Proteus, PCB made at school, €30 budget per group."]},
  tags:["Analogique","Proteus","AOP","LM3914","PCB"], tagsEn:["Analog","Proteus","Op-amps","LM3914","PCB"]},
 {id:"esp32", art:"esp32", status:"wip",
  fr:{t:"Station de mesure pour le jardin", s:"Un enregistreur basse consommation sur ESP32 qui suit l'humidité du sol et l'environnement, conçu pour rester dehors.", ctx:"Projet personnel · 2026",
      d:["Capteur capacitif d'humidité du sol et capteur de température et d'humidité de l'air (SHT31).","Horloge temps réel DS3231 et enregistrement des mesures sur carte microSD.","Alimentation sur batterie rechargeable (TP4056), boîtier étanche IP65 avec presse-étoupes.","Firmware en C++ sous PlatformIO, budget matériel de 25 à 40 €."]},
  en:{t:"Garden monitoring station", s:"A low-power ESP32 data logger that tracks soil moisture and the environment, built to live outdoors.", ctx:"Personal project · 2026",
      d:["Capacitive soil-moisture sensor and air temperature and humidity sensor (SHT31).","DS3231 real-time clock and data logging to a microSD card.","Rechargeable battery (TP4056), IP65 waterproof enclosure with cable glands.","C++ firmware with PlatformIO, hardware budget of €25 to €40."]},
  tags:["ESP32","C++","PlatformIO","Basse consommation","Capteurs"], tagsEn:["ESP32","C++","PlatformIO","Low power","Sensors"]},
 {id:"map", art:"map", status:null,
  fr:{t:"Carte interactive des anciens élèves", s:"Une carte web pour retrouver les anciens élèves de Fénelon Sainte-Marie par ville, école, filière et promotion.", ctx:"Projet web personnel · 2026",
      d:["Carte Leaflet en HTML et JavaScript, publiée sur GitHub Pages.","Filtres par promotion, ville, établissement et filière.","Données saisies dans Google Sheets puis converties en JSON pour mettre la carte à jour."]},
  en:{t:"Interactive alumni map", s:"A web map to find Fénelon Sainte-Marie alumni by city, school, field and class year.", ctx:"Personal web project · 2026",
      d:["Leaflet map in HTML and JavaScript, hosted on GitHub Pages.","Filters by class year, city, school and field.","Data entered in Google Sheets, then converted to JSON to update the map."]},
  tags:["JavaScript","Leaflet","GitHub Pages","JSON"]}
];

const PATH = [
 {url:"https://enseirb-matmeca.bordeaux-inp.fr/fr",img:"enseirb",logo:"img/enseirb-logo.jpg",when:{fr:"2025 – 2028",en:"2025 – 2028"}, fr:{t:"Cycle ingénieur, filière Électronique",w:"ENSEIRB-MATMECA, Bordeaux INP",d:["Électronique numérique et analogique, circuits intégrés, systèmes embarqués, traitement du signal, automatique.","Diplôme d'ingénieur attendu en 2028."]}, en:{t:"Engineering degree, Electronics track",w:"ENSEIRB-MATMECA, Bordeaux INP",d:["Digital and analog electronics, integrated circuits, embedded systems, signal processing, control.","Master's-level engineering degree expected in 2028."]}},
 {url:"https://vufbikes.com",img:"vuf",logo:"img/vuf-logo.jpg",when:{fr:"Juin – juillet 2026",en:"June – July 2026"}, fr:{t:"Stage en production et R&D",w:"VUF, vélos cargo, Pessac",d:["Passage par le kitting, le montage et la R&D, pour suivre un vélo cargo haut de gamme de la conception au produit fini.","Câblage électrique, contrôles au multimètre et essais.","Étude des systèmes électroniques qui pilotent les vélos."]}, en:{t:"Production and R&D internship",w:"VUF, cargo bikes, Pessac",d:["Rotated through kitting, assembly and R&D to see how a high-end cargo bike goes from design to the finished product.","Electrical wiring, multimeter checks and testing.","Studied the electronic systems that control the bikes."]}},
 {url:"https://www.fenelonsaintemarie.org",img:"tipe",logo:"img/fenelon-logo.jpg",when:{fr:"2023 – 2025",en:"2023 – 2025"}, fr:{t:"Classes préparatoires PCSI puis PC",w:"Lycée Fénelon Sainte-Marie, Paris",d:["Mathématiques, physique, chimie et informatique, environ 60 heures de travail par semaine.","TIPE en binôme : faire couler une bulle d'air et « léviter » une couche de glycérol au-dessus d'un coussin d'air, en faisant vibrer le récipient.","J'ai conçu la fixation légère des cylindres sur le haut-parleur, et la mesure de la fréquence et de l'amplitude par stroboscope et projection optique.","Nous avons échangé avec des chercheurs de l'ESPCI pour reproduire leur expérience à notre échelle."]}, en:{t:"Preparatory classes, PCSI then PC",w:"Lycée Fénelon Sainte-Marie, Paris",d:["Intensive maths, physics, chemistry and computer science, about 60 hours of work a week.","Research project (TIPE) in a pair: making an air bubble sink and a glycerol layer \"levitate\" above an air cushion by vibrating the container.","I designed the lightweight mount holding the cylinders on the loudspeaker, and the strobe-and-projection setup to measure frequency and amplitude.","We exchanged with ESPCI researchers to reproduce their experiment at our scale."]}}
];

const LEAD = [
 {poster:{mini:"img/bde-poster-mini.jpg",full:"img/bde-poster.jpg",fr:"Mon poster pour la Semaine de l'engagement 2026",en:"My poster for the 2026 Student Involvement Week"},
  fr:["Président du BDE ENSEIRB-MATMECA","Mandat de mars 2026 à mars 2027, à la tête d'une équipe de 30 membres. Je fais le lien entre les élèves et l'administration, et je coordonne les 53 clubs et associations de l'école : soirées, WEI, sécurité, locaux, budget et partenariats. Environ 500 étudiants au WEI et 600 entrées à la soirée Halloween."],
  en:["President of the ENSEIRB-MATMECA student union","Term from March 2026 to March 2027, leading a 30-member team. I am the link between students and the school's administration, and I coordinate the school's 53 clubs and societies: parties, the freshers' weekend, safety, premises, budget and partnerships. About 500 students at the freshers' weekend and 600 at the Halloween party."]},
 {fr:["HarvardX, Exercising Leadership","Cours en ligne d'Harvard sur edX consacré au leadership adaptatif."],en:["HarvardX, Exercising Leadership","Harvard online course on edX about adaptive leadership."]},
 {fr:["Cours particuliers de maths et de sciences","Depuis 2025, je fais cours à des lycéens en maths, physique et chimie avec Complétude, en adaptant chaque séance à l'élève."],en:["Maths and science tutoring","Since 2025, I have tutored high-school students in maths, physics and chemistry with Complétude, adapting each lesson to the student."]},
 {fr:["Improvisation théâtrale","M'a appris à prendre la parole et à réagir vite en groupe."],en:["Improv theatre","Taught me to speak up and react quickly in a group."]}
];

const HOBBY_ART = {
  run:`<svg viewBox="0 20 300 96" preserveAspectRatio="xMidYMid meet"><path class="ln prof" d="M10 100 L40 88 L62 92 L90 60 L112 70 L140 34 L164 52 L188 40 L214 72 L240 58 L266 84 L290 78"/><path d="M10 100 L40 88 L62 92 L90 60 L112 70 L140 34 L164 52 L188 40 L214 72 L240 58 L266 84 L290 78 V112 H10Z" class="area"/><circle class="fw" r="5"><animateMotion dur="6s" repeatCount="indefinite" path="M10 100 L40 88 L62 92 L90 60 L112 70 L140 34 L164 52 L188 40 L214 72 L240 58 L266 84 L290 78"/></circle></svg>`,
  golf:`<svg viewBox="20 10 270 100" preserveAspectRatio="xMidYMid meet"><path class="wm" d="M10 104 H290"/><path class="ln shot" d="M40 102 Q140 -20 236 100"/><path class="ln" d="M246 104 V40"/><path class="fw" d="M246 40 l26 9 l-26 9z"/><circle class="fs ball" cx="40" cy="98" r="5"/></svg>`,
  basket:`<svg viewBox="70 0 220 120" preserveAspectRatio="xMidYMid meet"><path class="wm" d="M20 112 H280"/><path class="ln" d="M226 26 h40 M232 26 l6 22 h16 l6 -22"/><path class="ln" d="M270 8 V112" opacity=".4"/><g class="bounce"><circle cx="110" cy="40" r="16" class="fw"/><path d="M94 40 h32 M110 24 v32 M98 29 q12 11 0 22 M122 29 q-12 11 0 22" fill="none" stroke="var(--panel)" stroke-width="1.6"/></g><ellipse class="shadow" cx="110" cy="112" rx="16" ry="3"/></svg>`
};
const HOBBIES = [
 {art:"run", fr:{t:"Course et trail",p:"Route et trail, sorties longues avec du dénivelé.",l:["Trail des Arts de Cluny","Semi-marathon de Bordeaux","Trail de Bouliac, 32 km"]},
  en:{t:"Running and trail",p:"Road and trail running, long runs with elevation.",l:["Trail des Arts de Cluny","Bordeaux half marathon","Trail de Bouliac, 32 km"]}},
 {art:"golf", fr:{t:"Golf",p:"Plus de 10 ans de pratique : patience, concentration et précision.",l:[]},
  en:{t:"Golf",p:"More than 10 years of play: patience, focus and precision.",l:[]}},
 {art:"basket", fr:{t:"Basket",p:"Plus de 8 ans en équipe : communication et jeu collectif.",l:[]},
  en:{t:"Basketball",p:"More than 8 years on a team: communication and team play.",l:[]}}
];
const SKILLS = [
 {fr:"Électronique numérique et FPGA",en:"Digital electronics and FPGA",i:["VHDL","Xilinx Vivado","Nexys 4","Machines à états|State machines"]},
 {fr:"Systèmes embarqués et logiciel",en:"Embedded systems and software",i:["C","C++","Python","ESP32","PlatformIO","Sockets POSIX|POSIX sockets","Linux","Git / GitHub"]},
 {fr:"Électronique analogique",en:"Analog electronics",i:["Proteus","Amplificateurs opérationnels|Op-amps","Conception de PCB|PCB design","Mesure et instrumentation|Measurement"]},
 {fr:"Traitement du signal",en:"Signal processing",i:["MATLAB / Octave","FFT","Filtres RIF et RII|FIR and IIR filters"]},
 {fr:"Web",en:"Web",i:["HTML / CSS","JavaScript","Leaflet"]},
 {fr:"Langues",en:"Languages",i:["Français : langue maternelle|French: native","Anglais : bilingue|English: bilingual","Espagnol : intermédiaire, plusieurs années de cours, toujours en cours|Spanish: intermediate, several years of classes, still ongoing"]}
];

const T = {
 fr:{nav_projects:"Projets",nav_path:"Parcours",nav_skills:"Compétences",nav_about:"À propos",nav_contact:"Contact",
  status:"Je cherche un stage de 3 mois, de mi-mai à mi-août 2027",role:"Étudiant ingénieur en électronique",
  intro:"Je conçois des systèmes embarqués et du matériel numérique et analogique, du capteur jusqu'à l'affichage. En 2e année à l'ENSEIRB-MATMECA (Bordeaux INP), bilingue français-anglais.",
  cta_projects:"Voir mes projets",cta_contact:"Me contacter",
  c1:"Conditionnement",c1s:"AOP, filtrage",c2:"Traitement",c2s:"FPGA, ESP32",c3:"Données",c3s:"mémoire, logique",
  caption:"Passez la souris ou le doigt sur ces écrans : votre geste devient un signal. Je le filtre, je le numérise, je le stocke en binaire, puis je l'affiche sur 10 LED. C'est le chemin que suit chacun de mes projets, de l'indicateur UV au décodeur SSTV.",
  projects_title:"Projets",projects_lede:"Des projets d'école et des projets personnels, chacun mené de la conception aux tests. Cliquez sur un projet pour voir le détail.",
  wip:"En cours",details:"Voir le détail",
  path_title:"Parcours",path_lede:"Formation et expérience en entreprise.",
  lead_title:"Engagement",lead_lede:"Ce que je fais en dehors des cours, et qui m'apprend à travailler avec les autres.",
  nav_hobbies:"Loisirs",hobbies_title:"En dehors du labo",hobbies_lede:"Le sport tient une grande place dans ma vie : il m'apprend l'endurance, la régularité et le jeu collectif.",skills_title:"Compétences",skills_lede:"Les outils et langages que j'utilise dans mes projets.",
  about_title:"À propos",photo:"Photo à venir",
  about:["J'ai grandi entre la France et les États-Unis, dont sept ans à New York, et j'en ai gardé une double culture. J'ai l'habitude de côtoyer des personnes de nationalités différentes, et j'aime tisser un réseau qui dépasse les frontières.","Après deux ans de classes préparatoires à Paris, j'ai choisi l'électronique à l'ENSEIRB-MATMECA. Ce qui m'intéresse le plus, c'est le moment où le code rencontre le matériel : FPGA, microcontrôleurs, et les circuits qui les relient au monde réel.","Je vise l'aéronautique, le spatial, les semi-conducteurs et les télécommunications."],
  band1:"Étudiant ingénieur à l'ENSEIRB-MATMECA, à Talence, au sud de Bordeaux.",band2:"Avec l'équipe du BDE ENSEIRB-MATMECA que je préside en 2026 – 2027.",facts:[["7 ans","à New York"],["FR · US","double culture"],["2028","diplôme d'ingénieur"]],
  contact_title:"Travaillons ensemble",contact_text:"Je cherche un stage de 3 mois de mi-mai à mi-août 2027, en systèmes embarqués, FPGA ou conception électronique, en France ou à l'étranger.",
  email:"M'écrire",cv_fr:"CV en français",cv_en:"CV en anglais",mail_note:"",copy:"Copier l'adresse",copied:"Adresse copiée",
  footer:"Karl Richard · ENSEIRB-MATMECA, Bordeaux",close:"Fermer"},
 en:{nav_projects:"Projects",nav_path:"Background",nav_skills:"Skills",nav_about:"About",nav_contact:"Contact",
  status:"Looking for a 3-month internship, mid-May to mid-August 2027",role:"Electronics engineering student",
  intro:"I design embedded systems and digital and analog hardware, from the sensor to the display. Second-year student at ENSEIRB-MATMECA (Bordeaux INP), bilingual in French and English.",
  cta_projects:"See my projects",cta_contact:"Get in touch",
  c1:"Conditioning",c1s:"op-amps, filtering",c2:"Processing",c2s:"FPGA, ESP32",c3:"Data",c3s:"memory, logic",
  caption:"Move your mouse or finger over these screens: your gesture becomes a signal. I filter it, digitise it, store it in binary, then show it on 10 LEDs. Every one of my projects follows this path, from the UV meter to the SSTV decoder.",
  projects_title:"Projects",projects_lede:"School and personal projects, each taken from design to testing. Click a project to see the details.",
  wip:"In progress",details:"See details",
  path_title:"Background",path_lede:"Education and industry experience.",
  lead_title:"Involvement",lead_lede:"What I do outside class, and what it teaches me about working with people.",
  nav_hobbies:"Hobbies",hobbies_title:"Outside the lab",hobbies_lede:"Sport is a big part of my life: it teaches me endurance, consistency and teamwork.",skills_title:"Skills",skills_lede:"The tools and languages I use in my projects.",
  about_title:"About",photo:"Photo coming soon",
  about:["I grew up between France and the United States, including seven years in New York, and came away with a dual culture. I am used to working alongside people of many nationalities, and I enjoy building a network that reaches across borders.","After two years of preparatory classes in Paris, I chose electronics at ENSEIRB-MATMECA. What interests me most is where code meets hardware: FPGAs, microcontrollers, and the circuits that connect them to the real world.","I am aiming for aerospace, space, semiconductors and telecommunications."],
  band1:"Engineering student at ENSEIRB-MATMECA, in Talence, just south of Bordeaux.",band2:"With the ENSEIRB-MATMECA student union team I lead in 2026 – 2027.",facts:[["7 years","in New York"],["FR · US","dual culture"],["2028","engineering degree"]],
  contact_title:"Let's work together",contact_text:"I am looking for a 3-month internship from mid-May to mid-August 2027, in embedded systems, FPGA or electronic design, in France or abroad.",
  email:"Email me",cv_fr:"CV in French",cv_en:"CV in English",mail_note:"",copy:"Copy address",copied:"Address copied",
  footer:"Karl Richard · ENSEIRB-MATMECA, Bordeaux",close:"Close"}
};

/* Détail affiché quand on survole une partie de la bibliothèque des compétences (même ordre que SKILLS) */
const SKILL_INFO = [
 {fr:"Mis en pratique dans le décodeur SSTV vers VGA : machine à états qui détecte les tops de synchronisation, mémoire vidéo dual-port et contrôleur VGA, sur une carte Nexys 4 cadencée à 100 MHz.",
  en:"Put into practice in the SSTV to VGA decoder: a state machine that detects the sync pulses, a dual-port video RAM and a VGA controller, on a Nexys 4 board clocked at 100 MHz."},
 {fr:"La station de mesure du jardin tourne sur un ESP32 avec un firmware en C++ sous PlatformIO, une horloge DS3231 et l'enregistrement sur carte microSD. Mes projets sont publiés sur GitHub.",
  en:"The garden monitoring station runs on an ESP32 with C++ firmware built with PlatformIO, a DS3231 clock and logging to a microSD card. My projects are published on GitHub."},
 {fr:"L'indicateur d'indice UV : photodiode, amplificateur à transimpédance (AOP LMC6482) et bargraphe LM3914, simulés sous Proteus puis gravés à l'école. Aussi un amplificateur push-pull à MOSFET conçu sous Proteus.",
  en:"The UV index meter: photodiode, transimpedance amplifier (LMC6482 op-amp) and LM3914 bar graph, simulated in Proteus then etched at school. Also a MOSFET push-pull amplifier designed in Proteus."},
 {fr:"Le décodeur SSTV démodule un signal audio et repère les tops de synchronisation à 1200 Hz. Le traitement du signal fait partie de mon cursus à l'ENSEIRB-MATMECA.",
  en:"The SSTV decoder demodulates an audio signal and detects the 1200 Hz sync pulses. Signal processing is part of my course at ENSEIRB-MATMECA."},
 {fr:"La carte interactive des anciens de Fénelon Sainte-Marie : carte Leaflet, filtres en JavaScript, données JSON, publiée sur GitHub Pages. Ce site est aussi fait à la main en HTML, CSS et JavaScript.",
  en:"The interactive map of Fénelon Sainte-Marie alumni: a Leaflet map, JavaScript filters, JSON data, hosted on GitHub Pages. This site is also hand-written in HTML, CSS and JavaScript."},
 {fr:"Sept ans passés à New York : je travaille en anglais sans difficulté. Je continue l'espagnol.",
  en:"Seven years in New York: I work in English with ease. I am still taking Spanish classes."}
];
