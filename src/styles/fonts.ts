import { Poppins, Plus_Jakarta_Sans } from "next/font/google";

const POPPINS = Poppins({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--poppins",
  display: "swap",
  preload: true,
});
const JAKARTA = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--jakarta",
  display: "swap",
  preload: true,
});

export { POPPINS, JAKARTA };
