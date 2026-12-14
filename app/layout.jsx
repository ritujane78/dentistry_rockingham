import { Josefin_Sans } from "next/font/google";
import "./globals.css";

const josefinSans = Josefin_Sans({
  variable: "--font-josefin-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Rockingham Smiles | Harrisonburg, VA Dentist",
  description: "Care, comfort, and confidence at Rockingham Smiles in Harrisonburg, Virginia. Contact Dr. Atul Agrawal, DDS, and Dr. Nancy Bansal, DMD.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
