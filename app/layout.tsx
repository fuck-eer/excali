import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"], // Or other subsets as needed
	variable: "--font-poppins",
});

export const metadata: Metadata = {
	title: "ExcaliSave",
	description: "Just another Excalidraw clone with MongoDB integration",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body className={`${poppins.variable} ${poppins.variable} antialiased`}>
				{children}
				<Toaster />
			</body>
		</html>
	);
}
