import Header from "../_components/Header";
import Footer from "../_components/Footer";
import FAQsContent from "./FAQsContent";

export const metadata = {
  title: "Frequently Asked Questions | Rockingham Smiles",
  description:
    "Find answers to frequently asked questions about dental care, appointments, insurance, treatments, and more at Rockingham Smiles in Harrisonburg, VA.",
};

export default function FAQsPage() {
  return (
    <>
      <Header />
      <FAQsContent />
      <Footer />
    </>
  );
}