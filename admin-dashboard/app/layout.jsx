import "./globals.css";

export const metadata = {
  title: "Admin Dashboard",
  description: "Admin Panel",
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}