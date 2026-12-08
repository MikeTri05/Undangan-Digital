import { Caveat, Parisienne, Playfair_Display, Nunito_Sans } from "next/font/google";

export const tangan = Caveat({ subsets: ["latin"], weight: ["400", "600"] });
export const script = Parisienne({ subsets: ["latin"], weight: "400" });
export const serif = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"] });
export const sans = Nunito_Sans({ subsets: ["latin"], weight: ["300", "400", "600"] });