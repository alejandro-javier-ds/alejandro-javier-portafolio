import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar"; // <-- Importamos tu barra de navegación

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Alejandro Martinez | Data Science & AI",
  description: "Portafolio Profesional",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider 
          attribute="class" 
          defaultTheme="dark"
          enableSystem={false}
          >
          <SmoothScroll>
            <Navbar /> {/* <-- Y aquí ponemos la barra para que vuelva a aparecer */}
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}

