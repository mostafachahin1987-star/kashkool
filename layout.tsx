import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "كشكول | كل احتياجاتك في مكان واحد", description: "متجر كشكول للعناية الصحية والأدوات المنزلية والمشروبات" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
