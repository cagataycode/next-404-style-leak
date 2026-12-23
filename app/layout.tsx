import Link from "next/link";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Link href="/">Home</Link> <Link href="/missing">Missing</Link>{" "}
        <Link href="/forbidden">Forbidden</Link>{" "}
        <Link href="/unauthorized">Unauthorized</Link>
        {children}
      </body>
    </html>
  );
}
