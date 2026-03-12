import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bảng Điều Khiển Độ Mặn",
  description: "Bảng điều khiển quan trắc thủy văn và xâm nhập mặn",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        {/* Leaflet CSS – must be loaded globally */}
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          crossOrigin=""
        />
      </head>
      <body className="bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
