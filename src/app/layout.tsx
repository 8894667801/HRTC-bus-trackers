import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "HRTC Bus Schedule Tracker | Himachal Road Transport Corporation",
  description:
    "Search and track HRTC bus schedules across Himachal Pradesh. Find routes from Chandigarh, Mohali to Shimla, Manali, Dharamshala and all 12 districts of HP.",
  keywords:
    "HRTC, bus schedule, Himachal Pradesh, Chandigarh, Delhi, Shimla, Manali, bus tracker",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
