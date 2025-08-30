"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Github, Linkedin, Mail, Download } from "lucide-react";
import { Button } from "./ui/button";

export default function HeroSection() {
	const [isVisible, setIsVisible] = useState(false);
	const [currentRole, setCurrentRole] = useState(0);

	const roles = [
		"Full Stack Developer",
		"UI/UX Designer",
		"Frontend Specialist",
		"React Developer",
	];

	useEffect(() => {
		setIsVisible(true);
		const interval = setInterval(() => {
			setCurrentRole((prev) => (prev + 1) % roles.length);
		}, 3000);
		return () => clearInterval(interval);
	}, []);

	const scrollToSection = (sectionId: string) => {
		const element = document.getElementById(sectionId);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<section className="min-h-screen flex items-center justify-center relative overflow-hidden">
			{/* Background gradient */}
			<div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />
			
			{/* Animated background elements */}
			<div className="absolute inset-0 overflow-hidden">
				<div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
				<div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
				<div className="absolute top-40 left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />
			</div>

			<div className="container mx-auto px-4 relative z-10">
				<div className="text-center max-w-4xl mx-auto">
					{/* Profile Image */}
					<div className={`mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
						<div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-600 to-purple-600 p-1 shadow-2xl">
							<div className="w-full h-full rounded-full bg-gray-200 overflow-hidden">
								<img src="/guwe.jpeg" alt="profile" className="w-full h-full object-cover" />
							</div>
						</div>
					</div>

					{/* Main heading */}
					<div className={`mb-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
						<h1 className="text-5xl md:text-7xl font-bold mb-4">
							<span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
								Halo, Saya John
							</span>
						</h1>
						<div className="h-16 flex items-center justify-center">
							<h2 className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 font-medium">
								Saya seorang{" "}
								<span className="text-blue-600 dark:text-blue-400 font-semibold transition-all duration-500">
									{roles[currentRole]}
								</span>
							</h2>
						</div>
					</div>

					{/* Description */}
					<div className={`mb-8 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
						<p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
							Saya menciptakan pengalaman digital yang menakjubkan dengan teknologi modern.
							Spesialisasi dalam React, Next.js, dan TypeScript untuk membangun aplikasi web yang performant dan user-friendly.
						</p>
					</div>

					{/* CTA Buttons */}
					<div className={`mb-12 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
						<div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
							<Button
								size="lg"
								className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
								onClick={() => scrollToSection('projects')}
							>
								Lihat Proyek Saya
							</Button>
							<Button
								variant="outline"
								size="lg"
								className="px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 border-2 hover:bg-gray-50 dark:hover:bg-gray-800"
								onClick={() => scrollToSection('contact')}
							>
								<Download className="mr-2 h-4 w-4" />
								Unduh CV
							</Button>
						</div>
					</div>

					{/* Social Links */}
					<div className={`mb-16 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
						<div className="flex justify-center space-x-6">
							<a
								href="https://github.com"
								target="_blank"
								rel="noopener noreferrer"
								className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:bg-gray-50 dark:hover:bg-gray-700"
							>
								<Github className="h-6 w-6 text-gray-700 dark:text-gray-300" />
							</a>
							<a
								href="https://linkedin.com"
								target="_blank"
								rel="noopener noreferrer"
								className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:bg-gray-50 dark:hover:bg-gray-700"
							>
								<Linkedin className="h-6 w-6 text-blue-600" />
							</a>
							<a
								href="mailto:john@example.com"
								className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:bg-gray-50 dark:hover:bg-gray-700"
							>
								<Mail className="h-6 w-6 text-red-500" />
							</a>
						</div>
					</div>

					{/* Scroll indicator */}
					<div className={`transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
						<button
							onClick={() => scrollToSection('about')}
							className="animate-bounce hover:animate-none transition-all duration-300 transform hover:scale-110"
						>
							<ChevronDown className="h-8 w-8 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" />
						</button>
					</div>
				</div>
			</div>
		</section>
	);
}