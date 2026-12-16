import type { Metadata } from "next";
import { Anton, Poppins, Sacramento } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import Chatbot from "@/components/Chatbot";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sacramento = Sacramento({
  variable: "--font-sacramento",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Mohammed Nouman",
  description: "Portfolio of Mohammed Nouman.",
  icons: {
    icon: "/assets/images/MN (1).png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${poppins.variable} ${sacramento.variable} h-full scroll-smooth bg-background antialiased`}
    >
      <body className="m-0 flex min-h-full flex-col bg-background font-sans text-foreground selection:bg-red selection:text-white">
        <CustomCursor />
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
