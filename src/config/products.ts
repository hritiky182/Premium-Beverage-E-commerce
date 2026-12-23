import pistachioImg from "@/assets/images/flavour-pistachio.svg";
import orangeImg from "@/assets/images/flavour-orange.svg";
import peachImg from "@/assets/images/flavour-peach.svg";
import lemonImg from "@/assets/images/flavour-lemon.svg";
import strawberryImg from "@/assets/images/flavour-strawberry.svg";
import { DEFAULT_BUSINESS_CONFIG } from "./business";

export type FlavourId = "pistachio" | "orange" | "peach" | "lemon" | "strawberry";

export interface FlavourProduct {
  id: FlavourId;
  name: string;
  nameFr: string;
  nameAr: string;
  noteFr: string;
  noteAr: string;
  image: string;
  bottleSizeLitres: number;
  priceMad: number;
  isAvailable: boolean;
  displayOrder: number;
  theme: {
    accent: string;
    softBg: string;
    border: string;
    deepText: string;
    pillBg: string;
    dot: string;
  };
}

/**
 * Centralized product catalog.
 * Replace `image` paths with real studio photography when available.
 * All bottle capacities and prices read directly from DEFAULT_BUSINESS_CONFIG.
 */
const RAW_FLAVOUR_PRODUCTS: FlavourProduct[] = [
  {
    id: "pistachio",
    name: "Pistachio",
    nameFr: "Pistache",
    nameAr: "فستق",
    noteFr: "Une boisson douce et raffinée, appréciée lors des cérémonies et réceptions.",
    noteAr: "مشروب ناعم وأنيق يليق بحفلات الزفاف والاستقبالات.",
    image: pistachioImg,
    bottleSizeLitres: DEFAULT_BUSINESS_CONFIG.bottleSizeLitres,
    priceMad: DEFAULT_BUSINESS_CONFIG.bottlePriceMad,
    isAvailable: true,
    displayOrder: 1,
    theme: {
      accent: "#6B9E5E",
      softBg: "#EFF6EC",
      border: "#CDE2C6",
      deepText: "#3E6833",
      pillBg: "#E1F0DC",
      dot: "#6B9E5E",
    },
  },
  {
    id: "orange",
    name: "Orange",
    nameFr: "Orange",
    nameAr: "برتقال",
    noteFr: "Une saveur généreuse et lumineuse, idéale pour les tables familiales et événements.",
    noteAr: "نكهة مشرقة ومنعشة مثالية للموائد العائلية والمناسبات.",
    image: orangeImg,
    bottleSizeLitres: DEFAULT_BUSINESS_CONFIG.bottleSizeLitres,
    priceMad: DEFAULT_BUSINESS_CONFIG.bottlePriceMad,
    isAvailable: true,
    displayOrder: 2,
    theme: {
      accent: "#EA7B2D",
      softBg: "#FFF3EB",
      border: "#FAD7BE",
      deepText: "#B5520E",
      pillBg: "#FDE4D2",
      dot: "#EA7B2D",
    },
  },
  {
    id: "peach",
    name: "Peach",
    nameFr: "Pêche",
    nameAr: "خوخ",
    noteFr: "Une saveur veloutée et équilibrée, pensée pour les mariages et restaurants.",
    noteAr: "نكهة لطيفة ومتوازنة تناسب الأعراس والمطاعم.",
    image: peachImg,
    bottleSizeLitres: DEFAULT_BUSINESS_CONFIG.bottleSizeLitres,
    priceMad: DEFAULT_BUSINESS_CONFIG.bottlePriceMad,
    isAvailable: true,
    displayOrder: 3,
    theme: {
      accent: "#E88B72",
      softBg: "#FFF2EE",
      border: "#F8D2C8",
      deepText: "#B4543B",
      pillBg: "#FCE0D8",
      dot: "#E88B72",
    },
  },
  {
    id: "lemon",
    name: "Lemon",
    nameFr: "Citron",
    nameAr: "ليمون",
    noteFr: "Une touche vive et rafraîchissante pour accompagner tous vos moments festifs.",
    noteAr: "نكهة منعشة وحيوية ترافق مختلف مناسباتكم الاحتفالية.",
    image: lemonImg,
    bottleSizeLitres: DEFAULT_BUSINESS_CONFIG.bottleSizeLitres,
    priceMad: DEFAULT_BUSINESS_CONFIG.bottlePriceMad,
    isAvailable: true,
    displayOrder: 4,
    theme: {
      accent: "#D4AE2C",
      softBg: "#FEFBEB",
      border: "#F6E9A8",
      deepText: "#8C6F0E",
      pillBg: "#FAF1C2",
      dot: "#D4AE2C",
    },
  },
  {
    id: "strawberry",
    name: "Strawberry",
    nameFr: "Fraise",
    nameAr: "فراولة",
    noteFr: "Une couleur éclatante et une saveur gourmande pour vos fêtes et célébrations.",
    noteAr: "لون جذاب ونكهة محبوبة لحفلات أعياد الميلاد والاحتفالات.",
    image: strawberryImg,
    bottleSizeLitres: DEFAULT_BUSINESS_CONFIG.bottleSizeLitres,
    priceMad: DEFAULT_BUSINESS_CONFIG.bottlePriceMad,
    isAvailable: true,
    displayOrder: 5,
    theme: {
      accent: "#D64560",
      softBg: "#FFF0F3",
      border: "#F8C9D2",
      deepText: "#A0253D",
      pillBg: "#FAD8E0",
      dot: "#D64560",
    },
  },
];

export const FLAVOUR_PRODUCTS: FlavourProduct[] = [...RAW_FLAVOUR_PRODUCTS].sort(
  (a, b) => a.displayOrder - b.displayOrder
);
