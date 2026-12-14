import "./globals.css";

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
