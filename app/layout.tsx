import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

//Bind Manrope to the Tailwind v4 sans token
const manrope = Manrope({
	subsets: ["latin"],
	weight: ["200", "300", "400", "500", "600", "700", "800"],
	variable: "--font-manrope",
});

export const metadata: Metadata = {
	title: "Advice generator app",
	description: "Get random advice",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<head>
				<meta charSet="UTF-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1.0" />
				<link
					rel="icon"
					type="image/png"
					sizes="32x32"
					href="./images/favicon-32x32.png"
				/>
			</head>

			<body className={`${manrope.variable} antialiased`}>
				{children}
			</body>
		</html>
	);
}
