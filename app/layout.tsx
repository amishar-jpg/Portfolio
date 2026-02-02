import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata = {
  title: "Amisha Ranjan | Portfolio",
  description:
    "Data Analytics, ML & Full-Stack Developer from IIT Roorkee | Crafting innovative solutions with data and code",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0a1420] text-gray-100 antialiased">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
