"use client";

import { useState, useEffect, useRef } from "react";
import { ExternalLink, Github, Filter, Search } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";

interface Project {
	id: number;
	title: string;
	description: string;
	image: string;
	category: string;
	technologies: string[];
	githubUrl?: string;
	liveUrl?: string;
	featured: boolean;
}

const projects: Project[] = [
	{
		id: 1,
		title: "E-Commerce Platform",
		description: "Platform e-commerce modern dengan fitur lengkap termasuk payment gateway, inventory management, dan analytics dashboard.",
		image: "/projects/Ecommerce.jpg",
		category: "Web App",
		technologies: ["Next.js", "TypeScript", "Prisma", "Stripe"],
		githubUrl: "https://github.com",
		liveUrl: "https://example.com",
		featured: true
	},
	{
		id: 2,
		title: "Task Management App",
		description: "Aplikasi manajemen tugas dengan real-time collaboration, drag & drop interface, dan notifikasi push.",
		image: "/projects/Taskmanagement.jpg",
		category: "Web App",
		technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
		githubUrl: "https://github.com",
		liveUrl: "https://example.com",
		featured: true
	},
	{
		id: 3,
		title: "Weather Dashboard",
		description: "Dashboard cuaca interaktif dengan visualisasi data, forecast 7 hari, dan integrasi multiple weather APIs.",
		image: "/projects/weathermanagement.jpg",
		category: "Dashboard",
		technologies: ["Vue.js", "Chart.js", "OpenWeather API"],
		githubUrl: "https://github.com",
		liveUrl: "https://example.com",
		featured: false
	},
	{
		id: 4,
		title: "Portfolio Website",
		description: "Website portfolio responsif dengan animasi smooth, dark mode, dan optimasi SEO.",
		image: "/projects/portofolio.png",
		category: "Website",
		technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
		githubUrl: "https://github.com",
		liveUrl: "https://example.com",
		featured: false
	},
	{
		id: 5,
		title: "Mobile Banking App",
		description: "Aplikasi mobile banking dengan fitur transfer, pembayaran, dan investment tracking.",
		image: "/projects/Mobilebanking.jpg",
		category: "Mobile App",
		technologies: ["React Native", "Redux", "Firebase"],
		githubUrl: "https://github.com",
		featured: true
	},
	{
		id: 6,
		title: "Analytics Dashboard",
		description: "Dashboard analytics dengan real-time data visualization dan custom reporting.",
		image: "/projects/DAshboardAnalytics.jpg",
		category: "Dashboard",
		technologies: ["React", "D3.js", "Python", "FastAPI"],
		githubUrl: "https://github.com",
		liveUrl: "https://example.com",
		featured: false
	}
];

const categories = ["Semua", "Web App", "Mobile App", "Website", "Dashboard"];

export default function ProjectsSection() {
	const [selectedCategory, setSelectedCategory] = useState("Semua");
	const [searchTerm, setSearchTerm] = useState("");
	const [visibleProjects, setVisibleProjects] = useState<number[]>([]);
	const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
	const projectsRef = useRef<HTMLDivElement>(null);

	// Filter projects based on category and search term
	const filteredProjects = projects.filter(project => {
		const matchesCategory = selectedCategory === "Semua" || project.category === selectedCategory;
		const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
							  project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
							  project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
		return matchesCategory && matchesSearch;
	});

	// Intersection Observer for animations
	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const id = parseInt(entry.target.getAttribute('data-id') || '0');
						setVisibleProjects(prev => [...prev, id]);
					}
				});
			},
			{ threshold: 0.1 }
		);

		const projectElements = projectsRef.current?.querySelectorAll('[data-id]');
		projectElements?.forEach(element => observer.observe(element));

		return () => observer.disconnect();
	}, [filteredProjects]);

	// Handle image loading
	const handleImageLoad = (projectId: number) => {
		setLoadedImages(prev => new Set([...prev, projectId]));
	};

	return (
		<section id="projects" className="py-20 bg-white dark:bg-gray-800">
			<div className="container mx-auto px-4">
				{/* Section Header */}
				<div className="text-center mb-16">
					<h2 className="text-4xl md:text-5xl font-bold mb-4">
						<span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
							Proyek Saya
						</span>
					</h2>
					<p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
						Koleksi proyek yang telah saya kerjakan dengan berbagai teknologi modern
					</p>
				</div>

				{/* Filters and Search */}
				<div className="mb-12">
					<div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
						{/* Category Filter */}
						<div className="flex flex-wrap gap-2 justify-center lg:justify-start">
							{categories.map((category) => (
								<Button
									key={category}
									variant={selectedCategory === category ? "default" : "outline"}
									size="sm"
									onClick={() => setSelectedCategory(category)}
									className={`transition-all duration-300 ${
										selectedCategory === category
											? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
											: "hover:bg-gray-100 dark:hover:bg-gray-700"
									}`}
								>
									<Filter className="h-4 w-4 mr-2" />
									{category}
								</Button>
							))}
						</div>

						{/* Search */}
						<div className="relative w-full lg:w-80">
							<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
							<Input
								type="text"
								placeholder="Cari proyek..."
								value={searchTerm}
								onChange={(e) => setSearchTerm(e.target.value)}
								className="pl-10 pr-4 py-2 w-full"
							/>
						</div>
					</div>
				</div>

				{/* Featured Projects */}
				{selectedCategory === "Semua" && searchTerm === "" && (
					<div className="mb-16">
						<h3 className="text-2xl font-bold mb-8 text-center">Proyek Unggulan</h3>
						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
							{projects.filter(p => p.featured).map((project, index) => (
								<Card
									key={`featured-${project.id}`}
									data-id={project.id}
									className={`group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
										visibleProjects.includes(project.id)
											? 'opacity-100 translate-y-0'
											: 'opacity-0 translate-y-8'
									}`}
									style={{ transitionDelay: `${index * 200}ms` }}
								>
									<div className="relative overflow-hidden rounded-t-lg">
										<div className="absolute top-4 left-4 z-10">
											<span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
												Unggulan
											</span>
										</div>
										{!loadedImages.has(project.id) && (
											<div className="w-full h-48 bg-gray-200 dark:bg-gray-700 animate-pulse" />
										)}
										<img
											src={project.image}
											alt={project.title}
											className={`w-full h-48 object-cover transition-all duration-500 group-hover:scale-110 ${
												loadedImages.has(project.id) ? 'opacity-100' : 'opacity-0'
											}`}
											onLoad={() => handleImageLoad(project.id)}
											loading="lazy"
										/>
									</div>
									<CardContent className="p-6">
										<div className="flex items-center justify-between mb-2">
											<span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
												{project.category}
											</span>
										</div>
										<h4 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
											{project.title}
										</h4>
										<p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
											{project.description}
										</p>
										<div className="flex flex-wrap gap-2 mb-4">
											{project.technologies.map((tech, techIndex) => (
												<span
													key={techIndex}
													className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded"
												>
													{tech}
												</span>
											))}
										</div>
										<div className="flex gap-3">
											{project.githubUrl && (
												<Button variant="outline" size="sm" asChild>
													<a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
														<Github className="h-4 w-4 mr-2" />
														Code
													</a>
												</Button>
											)}
											{project.liveUrl && (
												<Button size="sm" asChild>
													<a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
														<ExternalLink className="h-4 w-4 mr-2" />
														Demo
													</a>
												</Button>
											)}
										</div>
									</CardContent>
								</Card>
							))}
						</div>
					</div>
				)}

				{/* All Projects */}
				<div>
					<h3 className="text-2xl font-bold mb-8 text-center">
						{selectedCategory === "Semua" && searchTerm === "" ? "Semua Proyek" : "Hasil Pencarian"}
						{filteredProjects.length > 0 && (
							<span className="text-lg font-normal text-gray-600 dark:text-gray-300 ml-2">
								({filteredProjects.length} proyek)
							</span>
						)}
					</h3>
					
					{filteredProjects.length === 0 ? (
						<div className="text-center py-16">
							<div className="text-gray-400 dark:text-gray-500 mb-4">
								<Search className="h-16 w-16 mx-auto mb-4" />
								<p className="text-xl">Tidak ada proyek yang ditemukan</p>
								<p className="text-sm mt-2">Coba ubah filter atau kata kunci pencarian</p>
							</div>
						</div>
					) : (
						<div ref={projectsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
							{filteredProjects.map((project, index) => (
								<Card
									key={project.id}
									data-id={project.id}
									className={`group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
										visibleProjects.includes(project.id)
											? 'opacity-100 translate-y-0'
											: 'opacity-0 translate-y-8'
									}`}
									style={{ transitionDelay: `${index * 100}ms` }}
								>
									<div className="relative overflow-hidden rounded-t-lg">
										{!loadedImages.has(project.id) && (
											<div className="w-full h-48 bg-gray-200 dark:bg-gray-700 animate-pulse" />
										)}
										<img
											src={project.image}
											alt={project.title}
											className={`w-full h-48 object-cover transition-all duration-500 group-hover:scale-110 ${
												loadedImages.has(project.id) ? 'opacity-100' : 'opacity-0'
											}`}
											onLoad={() => handleImageLoad(project.id)}
											loading="lazy"
										/>
									</div>
									<CardContent className="p-6">
										<div className="flex items-center justify-between mb-2">
											<span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
												{project.category}
											</span>
											{project.featured && (
												<span className="text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-2 py-1 rounded">
													Unggulan
												</span>
											)}
										</div>
										<h4 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
											{project.title}
										</h4>
										<p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
											{project.description}
										</p>
										<div className="flex flex-wrap gap-2 mb-4">
											{project.technologies.map((tech, techIndex) => (
												<span
													key={techIndex}
													className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded"
												>
													{tech}
												</span>
											))}
										</div>
										<div className="flex gap-3">
											{project.githubUrl && (
												<Button variant="outline" size="sm" asChild>
													<a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
														<Github className="h-4 w-4 mr-2" />
														Code
													</a>
												</Button>
											)}
											{project.liveUrl && (
												<Button size="sm" asChild>
													<a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
														<ExternalLink className="h-4 w-4 mr-2" />
														Demo
													</a>
												</Button>
											)}
										</div>
									</CardContent>
								</Card>
							))}
						</div>
					)}
				</div>
			</div>
		</section>
	);
}