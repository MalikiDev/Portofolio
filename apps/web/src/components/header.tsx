"use client";
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ModeToggle } from "./mode-toggle";
import { Button } from "./ui/button";

export default function Header() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const links = [
		{ to: "/", label: "Beranda" },
		{ to: "#about", label: "Tentang" },
		{ to: "#projects", label: "Proyek" },
		{ to: "#contact", label: "Kontak" },
	] as const;

	return (
		<header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
			<div className="container mx-auto px-4">
				<div className="flex h-16 items-center justify-between">
					{/* Logo */}
					<Link href="/" className="flex items-center space-x-2">
						<div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
							<span className="text-white font-bold text-sm">P</span>
						</div>
						<span className="font-bold text-xl">Portfolio</span>
					</Link>

					{/* Desktop Navigation */}
					<nav className="hidden md:flex items-center space-x-8">
						{links.map(({ to, label }) => (
							<Link
								key={to}
								href={to}
								className="text-sm font-medium transition-colors hover:text-primary relative group"
							>
								{label}
								<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
							</Link>
						))}
					</nav>

					{/* Right side - Theme toggle and mobile menu */}
					<div className="flex items-center space-x-2">
						<ModeToggle />
						
						{/* Mobile menu button */}
						<Button
							variant="ghost"
							size="icon"
							className="md:hidden"
							onClick={() => setIsMenuOpen(!isMenuOpen)}
						>
							{isMenuOpen ? (
								<X className="h-5 w-5" />
							) : (
								<Menu className="h-5 w-5" />
							)}
						</Button>
					</div>
				</div>

				{/* Mobile Navigation */}
				{isMenuOpen && (
					<div className="md:hidden border-t">
						<nav className="flex flex-col space-y-4 px-4 py-6">
							{links.map(({ to, label }) => (
								<Link
									key={to}
									href={to}
									className="text-sm font-medium transition-colors hover:text-primary"
									onClick={() => setIsMenuOpen(false)}
								>
									{label}
								</Link>
							))}
						</nav>
					</div>
				)}
			</div>
		</header>
	);
}
