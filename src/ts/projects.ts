import foundationModels from "../../public/work/3d-foundation-models.jpg";
import chdClassifier from "../../public/work/chd-classifier.jpg";
import hsc from "../../public/work/hsc.jpg";
import jobManager from "../../public/work/job-manager.jpg";
import munichBikes from "../../public/work/munich-bikes.jpg";
import neuralNavi from "../../public/work/neural-navi.jpg";
import panacheBooth from "../../public/work/panache-booth.jpg";
import sortingAlgorithms from "../../public/work/sorting-algorithms.jpg";
import testiply from "../../public/work/testiply.jpg";
import { Project } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "neural-navi",
    title: "Neural Navi",
    summary: "Predicts braking from camera and vehicle data.",
    description:
      "A driver-assistance system that predicts braking from camera and vehicle data, running end-to-end on a Raspberry Pi in under 8 ms. It was my research thesis at DHBW Stuttgart, supervised by Bosch.",
    image: {
      src: neuralNavi,
      alt: "View through a windshield with lane markings, telemetry and a braking prediction overlaid",
      caption: "Concept mock-up",
    },
    technologies: [
      "PyTorch",
      "Computer Vision",
      "Model Quantization",
      "CAN / OBD-II",
    ],
    keywords: ["Edge Inference", "Multimodal Fusion"],
    date: "Oct 2024 - Jul 2025",
    github: "https://github.com/floriankulig/neural-navi",
    externalLink:
      "https://github.com/floriankulig/neural-navi/raw/refs/heads/master/paper_dhbw.pdf",
  },
  {
    id: "3d-foundation-models",
    title: "Towards 3D Foundation Models",
    summary: "Exploring JEPA for 3D scene representations.",
    description:
      "Research into how far JEPA can carry a compact 3D foundation model. Several camera views are fused into one 3D scene representation on the nuScenes mini split, with state-space models and custom kernels to keep it fast. Currently paused for my research at Isar Robotics.",
    image: {
      src: foundationModels,
      alt: "3D view of an intersection with detected vehicles and predicted paths",
      caption: "Concept illustration",
    },
    technologies: ["PyTorch", "JEPA", "Multi-Camera Fusion", "GPU Kernels"],
    keywords: ["JEPA", "3D Vision"],
    date: "Jul 2026 - Oct 2026, paused",
  },
  {
    id: "hsc",
    title: "HSC Mobile Wood Processing Center",
    summary: "Control software for a rare machine, four worldwide.",
    description:
      "A truck with a chainsaw, splitter and crane in one unit, built four times worldwide. I adapt its PLC control software and the CAN bus communication between its parts, including safety-critical functions like the deadman switches. There is no documentation, so every change starts with reverse-engineering.",
    image: {
      src: hsc,
      alt: "Black and green truck carrying a wood-processing machine with an operator cabin",
    },
    technologies: ["PLC", "CAN Bus", "Structured Text", "C"],
    keywords: ["Embedded", "Safety-Critical"],
    date: "Jan 2026 - ongoing",
    client: { name: "Zolnhofer", link: "https://www.zolnhofer.de/start.html" },
  },
  {
    id: "chd-classifier",
    title: "CHD Classifier Evaluation",
    summary: "Comparing classifiers for coronary heart disease.",
    description:
      "An end-to-end pipeline that compares support vector machines, k-nearest neighbors and logistic regression for classifying coronary heart disease, across several feature-engineering strategies.",
    image: {
      src: chdClassifier,
      alt: "Desktop screen with decision boundaries and model comparison charts",
    },
    technologies: [
      "Jupyter Notebook",
      "Machine Learning",
      "Scikit-Learn",
      "Feature Engineering",
    ],
    keywords: ["Machine Learning", "Evaluation"],
    date: "May 2025",
    github: "https://github.com/floriankulig/chd-classifier",
  },
  {
    id: "munich-bikes",
    title: "Munich's Bicycle Traffic",
    summary: "Cycling data from 2008 to 2024, made readable.",
    description:
      "An interactive dashboard and a set of static charts on data from Munich's bicycle counting stations, 2008 to 2024. Made for people who don't work with data.",
    image: {
      src: munichBikes,
      alt: "Laptop showing charts and heatmaps of bicycle traffic",
    },
    technologies: ["Python", "Pandas", "Matplotlib"],
    keywords: ["Data Science", "Visualization"],
    date: "Jan 2025",
    team: [
      { name: "David Faiß", link: "https://github.com/kivi280" },
      { name: "Florian Kulig" },
    ],
    github: "https://github.com/floriankulig/data-science-vl",
  },
  {
    id: "job-manager",
    title: "Job Manager",
    summary: "Order and route planning for a forestry business.",
    description:
      "A web app for a company that processes firewood on site. It replaced the spreadsheets and handwritten notes they used to manage orders and plan routes.",
    image: { src: jobManager, alt: "Laptop showing the details of a single order" },
    technologies: ["React", "NextJS", "Firebase", "TypeScript"],
    keywords: ["React", "Firebase"],
    date: "June 2023",
    client: { name: "Zolnhofer", link: "https://www.zolnhofer.de/start.html" },
  },
  {
    id: "testiply",
    title: "Testiply",
    summary: "Connects developers with beta testers.",
    description:
      "A platform where developers share beta versions of their apps and collect feedback from testers. It started as a student coding challenge.",
    image: {
      src: testiply,
      alt: "Laptop showing an app overview with downloads and ratings",
    },
    technologies: ["React", "NextJS", "MongoDB", "Express"],
    keywords: ["React", "Interaction"],
    date: "Dec 2021 - Feb 2022",
    team: [
      { name: "Noel Mayr", link: "https://github.com/Nollknolle" },
      { name: "Florian Kulig" },
    ],
    externalLink: "https://testiply.vercel.app",
    github: "https://github.com/floriankulig/testiply",
  },
  {
    id: "panache-booth",
    title: "Panache Booth",
    summary: "A fictional peer-to-peer shop.",
    description:
      "An online shop where anyone can buy and sell, built by a team of two for a university course, with a focus on user experience and conversion.",
    image: { src: panacheBooth, alt: "Laptop on a wooden table showing a vendor profile" },
    technologies: ["Angular", "Node", "SQLite", "Express"],
    keywords: ["Angular", "UX"],
    date: "Dec 2023 - Jan 2024",
    team: [
      { name: "Lars Huzel", link: "https://github.com/lars-1503" },
      { name: "Florian Kulig" },
    ],
    github: "https://github.com/floriankulig/panache-booth",
  },
  {
    id: "sorting-algorithms",
    title: "Sorting Algorithm Visualizer",
    summary: "My first coding project.",
    description:
      "My first coding project: a small desktop app that shows how popular sorting algorithms work, step by step.",
    image: {
      src: sortingAlgorithms,
      alt: "Tablet showing blue bars of different lengths, partly sorted",
    },
    technologies: ["Python", "Tkinter"],
    keywords: ["Python", "Visualization"],
    date: "March 2020",
    github: "https://github.com/floriankulig/SortingVisualizer",
  },
];
