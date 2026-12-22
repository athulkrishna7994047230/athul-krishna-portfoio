export const portfolioData = {
  personal: {
    name: "Athul Krishna R",
    headline: "Electrical & Electronics Engineering Student | IoT & Embedded Systems",
    tagline:
      "Building ESP32 hardware, custom PCBs, autonomous robotics, and real-time telemetry systems from the ground up.",
    location: "Chittur, Kerala, India",
    email: "athulkrishnaa82@gmail.com",
    phone: "+91 7994047230",
    linkedin: "https://www.linkedin.com/in/athulkrishnaa82",
    status: "Open to Embedded Systems, IoT & Hardware Engineering Internships",
  },
  about: {
    summary:
      "B.Tech Electrical and Electronics Engineering student at Government Engineering College (GEC) Thrissur with a prior Diploma in EEE (CGPA: 8.88). Focused on embedded systems, IoT hardware, robotics, and custom PCB design using EasyEDA and KiCad. My hands-on experience spans robot assembly and testing at Genrobotics, high-voltage substation operations at a 110 kV KSEB substation, and applied engineering at IIT Palakkad. On campus, I serve as Technical Co-Lead at IEDC GEC Thrissur, Tech Lead at µLearn, and Technical Sub Head of the EEE Association, regularly leading robotics and PCB design workshops.",
    highlights: [
      { label: "Current Degree", value: "B.Tech EEE (2025–2028)" },
      { label: "Prior Diploma", value: "EEE · 8.88 CGPA" },
      { label: "Focus Areas", value: "ESP32 · PCB Design · Robotics" },
      { label: "Campus Roles", value: "Tech Lead @ µLearn & IEDC" },
    ],
  },
  projects: [
    {
      title: "CanSat Flight Computer & LoRa Ground Station",
      category: "Aerospace / Telemetry",
      problem:
        "Capturing reliable flight telemetry and triggering timely recovery deployment in a compact, self-contained satellite payload.",
      solution:
        "Designed a CanSat flight computer with autonomous parachute deployment paired with a live LoRa ground station displaying real-time data on an OLED screen.",
      technologies: ["ESP32", "LoRa", "OLED Display", "I2C", "Telemetry"],
      contribution:
        "Engineered the embedded hardware integration, sensor interfacing, wireless telemetry link, and OLED ground station readout.",
      outcome: "Functional flight computer and live ground-station telemetry system.",
    },
    {
      title: "RFID-Integrated Autonomous Line Follower",
      category: "Autonomous Robotics",
      problem:
        "Enabling an autonomous line-following robot to identify specific track checkpoints accurately while navigating at speed.",
      solution:
        "Developed an RFID-enabled autonomous line follower built for IEEE SB GEC Thrissur, combining path tracking with tag-based detection.",
      technologies: ["Arduino / ESP32", "RFID", "Embedded C++", "Sensor Integration"],
      contribution:
        "Designed and built the complete robot hardware and integrated RFID checkpoint reading with motor control logic.",
      outcome: "Competition-ready autonomous robot developed for IEEE SB GEC Thrissur.",
    },
    {
      title: "ESP-Based 5-DOF Robotic Arm",
      category: "Robotics & Control",
      problem:
        "Creating a low-cost, multi-axis robotic manipulator capable of coordinated movement using accessible hardware.",
      solution:
        "Constructed a scrap-built multi-DOF (5-DOF) robotic arm driven by an ESP microcontroller.",
      technologies: ["ESP32", "Servo Control", "Hardware Prototyping"],
      contribution:
        "Fabricated the mechanical arm structure from repurposed materials and handled electronic control integration.",
      outcome: "Showcased at the Phasor 2026 project exhibition.",
    },
    {
      title: "IoT Monitoring & Automation Systems",
      category: "IoT & Hardware",
      problem:
        "Automating environmental monitoring and utility tracking with low-power connected microcontrollers.",
      solution:
        "Built an ESP32-based weather monitoring system, an IoT water level monitoring system, a CNC plotter, and a multipurpose vacuum cleaner.",
      technologies: ["ESP32", "IoT", "Home Automation", "Soldering", "AutoCAD"],
      contribution:
        "End-to-end circuit wiring, soldering, microcontroller programming, and physical assembly.",
      outcome: "Portfolio of working hardware prototypes for practical everyday monitoring and control.",
    },
  ],
  experience: [
    {
      role: "Technical Co-Lead",
      organization: "IEDC GEC Thrissur",
      location: "Thrissur, Kerala, India",
      period: "Feb 2026 – Present",
      description:
        "Leading technical initiatives and coordinating student innovation activities as part of the IEDC GEC Thrissur executive team, including hands-on robotics and PCB design workshops.",
    },
    {
      role: "Tech Lead",
      organization: "µLearn GECTCR",
      location: "Thrissur, Kerala, India",
      period: "Jan 2026 – Present",
      description:
        "Guiding peer learning in embedded systems, IoT, and technical skill tracks for the µLearn campus chapter.",
    },
    {
      role: "Industrial Intern",
      organization: "KSEB 110 kV Substation, Viyyur",
      location: "Thrissur, Kerala, India",
      period: "Jun 2026 (10 days)",
      description:
        "Gained field exposure to high-voltage substation operations, electrical systems, and grid equipment.",
    },
    {
      role: "Electrical Technician (Part-Time)",
      organization: "Genrobotics",
      location: "Palakkad, Kerala, India",
      period: "Jan 2025 – Mar 2025",
      description:
        "Worked on the electrical assembly and testing of the Bandicoot robot.",
    },
    {
      role: "YIP 6.0 Block Level Intern",
      organization: "Kerala Startup Mission (with µLearn)",
      location: "Palakkad, Kerala, India",
      period: "Dec 2024 – Mar 2025",
      description:
        "Collaborated on the Young Innovators Programme in Palakkad district to support student innovation activities.",
    },
    {
      role: "Internship Trainee",
      organization: "EL Power Transformers Pvt. Ltd.",
      location: "Kanjikode, Palakkad, Kerala",
      period: "Apr 2024 (1 month)",
      description:
        "Learned fundamentals and advanced procedures for building and testing power and instrument transformers across various applications.",
    },
  ],
  skills: [
    {
      group: "Embedded & IoT",
      items: ["ESP32", "Arduino", "LoRa", "I2C", "Telemetry", "OLED Displays", "IoT & Home Automation"],
    },
    {
      group: "Hardware & PCB Design",
      items: ["EasyEDA", "KiCad", "PCB Designing", "Soldering", "Electrical Wiring", "Sensor Integration"],
    },
    {
      group: "Engineering Tools",
      items: ["AutoCAD", "Circuit Testing", "Robot Assembly & Testing"],
    },
    {
      group: "Leadership & Community",
      items: ["Workshop Facilitation", "Technical Coordination", "Team Leadership (IEDC / µLearn / EEE Assoc.)"],
    },
  ],
  education: [
    {
      degree: "B.Tech in Electrical and Electronics Engineering",
      institution: "Government Engineering College, Thrissur",
      board: "APJ Abdul Kalam Technological University",
      period: "Jul 2025 – Sep 2028",
      score: "Pursuing",
    },
    {
      degree: "Diploma in Electrical and Electronics Engineering",
      institution: "Government Polytechnic College, Palakkad",
      board: "State Board of Technical Education, Kerala",
      period: "2023 – 2025",
      score: "CGPA: 8.88",
    },
    {
      degree: "Plus Two (Higher Secondary)",
      institution: "KKMHSS Vandithavalam",
      board: "Board of Higher Secondary Examination, Kerala",
      period: "2023",
      score: "88%",
    },
    {
      degree: "THSLC",
      institution: "GTHS Chittur",
      board: "State Board of Technical Education, Kerala",
      period: "2021",
      score: "99%",
    },
  ],
};
