import { ThemeProvider } from "./components/ThemeProvider";
import "./globals.css";

export const metadata = {
  title: "Mehzad Galib — Data Analyst | Programmer | Researcher",
  description:
    "Portfolio of Mehzad Galib — MSc in Data Science at BUET, specializing in deep learning, urban analytics, and data-driven research. Explore projects, skills, and academic journey.",
  keywords: [
    "Mehzad Galib",
    "Data Analyst",
    "Data Science",
    "BUET",
    "Machine Learning",
    "Deep Learning",
    "Portfolio",
  ],
  openGraph: {
    title: "Mehzad Galib — Data Analyst | Programmer | Researcher",
    description:
      "MSc in Data Science at BUET. Specializing in deep learning, urban analytics, and data-driven research.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
