import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader";


export const metadata = {
  title: "Golden Fruit",
  description: "Premium Egyptian fruits and vegetables for export.",
};

const themeScript = `
  try {
    var t = localStorage.getItem("theme");
    if (t) document.documentElement.dataset.theme = t;
  } catch (e) {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="relative bg-page text-body antialiased">
        {/* Rounded "frame" like the reference: padding around the page,
            Navbar floats over the hero inside it */}
                    {/* <Preloader />  */}

        <div className="relative p-3 md:p-5">
          <Navbar />
          <main className="overflow-hidden rounded-3xl bg-surface">
            {children}
          </main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
