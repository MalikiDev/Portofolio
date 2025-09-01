"use client";

import { useState, useEffect, useRef } from "react";
import { Calendar, MapPin, Award, Code, Briefcase } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface TimelineItem {
	id: number;
	type: 'work' | 'education' | 'achievement';
	title: string;
	company: string;
	location: string;
	period: string;
	description: string;
	skills?: string[];
}

const timelineData: TimelineItem[] = [
	{
		id: 1,
		type: 'work',
		title: 'Frontend Developer',
		company: 'Tech Solutions Inc.',
		location: 'Jakarta, Indonesia',
		period: '2022 - Sekarang',
		description: 'Memimpin tim pengembangan frontend untuk aplikasi e-commerce skala besar. Mengimplementasikan arsitektur micro-frontend dan meningkatkan performa aplikasi hingga 40%.',
		skills: ['React', 'Next.js', 'TypeScript', 'GraphQL']
	},
	{
		id: 2,
		type: 'work',
		title: 'Full-Stack Developer',
		company: 'Digital Agency Pro',
		location: 'Lamongan, Indonesia',
		period: '2024 - 2025',
		description: 'Mengembangkan berbagai website dan aplikasi web untuk klien dari berbagai industri,desa,dan kebutuhan usaha lainnya. Fokus pada responsive design dan user experience.',
		skills: ['Vue.js', 'React', 'Laravel', 'Next.js']
	},
	{
		id: 3,
		type: 'education',
		title: 'S1 Teknik Informatika',
		company: 'Universitas Islam Lamongan',
		location: 'Lamongan, Indonesia',
		period: '2022 - 2025',
		description: 'Lulus dengan IPK 3.8. Fokus pada pengembangan software dan algoritma. Aktif dalam organisasi mahasiswa dan berbagai study programming.',
		skills: ['Php', 'Python', 'Data Structures', 'Algorithms']
	},
	{
		id: 4,
		type: 'achievement',
		title: 'Best Developer Award',
		company: 'Tech Conference 2024',
		location: 'Jakarta, Indonesia',
		period: '2024',
		description: 'Menerima penghargaan sebagai developer terbaik dalam kategori Frontend Innovation untuk kontribusi dalam pengembangan component library yang digunakan oleh 50+ perusahaan.',
		skills: ['Leadership', 'Innovation', 'Open Source']
	}
];

const skills = [
	{ name: 'React', level: 95 },
	{ name: 'Next.js', level: 90 },
	{ name: 'Laravel', level: 95 },
	{ name: 'TypeScript', level: 88 },
	{ name: 'Tailwind CSS', level: 92 },
	{ name: 'Node.js', level: 85 },
	{ name: 'Python', level: 75 },
];

export default function AboutSection() {
	const [visibleItems, setVisibleItems] = useState<number[]>([]);
	const [activeSkills, setActiveSkills] = useState<boolean[]>(new Array(skills.length).fill(false));
	const [imageLoaded, setImageLoaded] = useState(false);
	const timelineRef = useRef<HTMLDivElement>(null);
	const skillsRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const id = parseInt(entry.target.getAttribute('data-id') || '0');
						setVisibleItems(prev => [...prev, id]);
					}
				});
			},
			{ threshold: 0.3 }
		);

		const timelineItems = timelineRef.current?.querySelectorAll('[data-id]');
		timelineItems?.forEach(item => observer.observe(item));

		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					skills.forEach((_, index) => {
						setTimeout(() => {
							setActiveSkills(prev => {
								const newState = [...prev];
								newState[index] = true;
								return newState;
							});
						}, index * 200);
					});
				}
			},
			{ threshold: 0.5 }
		);

		if (skillsRef.current) {
			observer.observe(skillsRef.current);
		}

		return () => observer.disconnect();
	}, []);

	const getIcon = (type: string) => {
		switch (type) {
			case 'work':
				return <Briefcase className="h-5 w-5" />;
			case 'education':
				return <Code className="h-5 w-5" />;
			case 'achievement':
				return <Award className="h-5 w-5" />;
			default:
				return <Calendar className="h-5 w-5" />;
		}
	};

	const getIconColor = (type: string) => {
		switch (type) {
			case 'work':
				return 'text-blue-600 bg-blue-100 dark:bg-blue-900';
			case 'education':
				return 'text-green-600 bg-green-100 dark:bg-green-900';
			case 'achievement':
				return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900';
			default:
				return 'text-gray-600 bg-gray-100 dark:bg-gray-900';
		}
	};

	return (
		<section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
			<div className="container mx-auto px-4">
				{/* Section Header */}
				<div className="text-center mb-16">
					<h2 className="text-4xl md:text-5xl font-bold mb-4">
						<span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
							Tentang Saya
						</span>
					</h2>
					<p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
						Perjalanan karir dan keahlian yang telah saya kembangkan selama bertahun-tahun
					</p>
				</div>

				<div className="grid lg:grid-cols-2 gap-16">
					{/* Timeline */}
					<div>
						<h3 className="text-2xl font-bold mb-8 text-center lg:text-left">Perjalanan Profesional</h3>
						<div ref={timelineRef} className="relative">
							{/* Timeline line */}
							<div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>
							
							{timelineData.map((item, index) => (
								<div
									key={item.id}
									data-id={item.id}
									className={`relative pl-20 pb-12 transition-all duration-700 ${
										visibleItems.includes(item.id)
											? 'opacity-100 translate-x-0'
											: 'opacity-0 translate-x-8'
									}`}
									style={{ transitionDelay: `${index * 200}ms` }}
								>
									{/* Timeline icon */}
									<div className={`absolute left-6 w-6 h-6 rounded-full flex items-center justify-center ${getIconColor(item.type)}`}>
										{getIcon(item.type)}
									</div>
									
									<Card className="hover:shadow-lg transition-shadow duration-300">
										<CardContent className="p-6">
											<div className="flex items-start justify-between mb-2">
												<h4 className="text-xl font-semibold text-gray-900 dark:text-white">
													{item.title}
												</h4>
												<span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap ml-4">
													{item.period}
												</span>
											</div>
											<div className="flex items-center text-gray-600 dark:text-gray-300 mb-3">
												<span className="font-medium">{item.company}</span>
												<MapPin className="h-4 w-4 mx-2" />
												<span className="text-sm">{item.location}</span>
											</div>
											<p className="text-gray-600 dark:text-gray-300 mb-4">
												{item.description}
											</p>
											{item.skills && (
												<div className="flex flex-wrap gap-2">
													{item.skills.map((skill, skillIndex) => (
														<span
															key={skillIndex}
															className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
														>
															{skill}
														</span>
													))}
												</div>
											)}
										</CardContent>
									</Card>
								</div>
							))}
						</div>
					</div>

					{/* Skills */}
					<div>
						<h3 className="text-2xl font-bold mb-8 text-center lg:text-left">Keahlian Teknis</h3>
						<div ref={skillsRef} className="space-y-6">
							{skills.map((skill, index) => (
								<div key={skill.name} className="space-y-2">
									<div className="flex justify-between items-center">
										<span className="font-medium text-gray-900 dark:text-white">
											{skill.name}
										</span>
										<span className="text-sm text-gray-600 dark:text-gray-300">
											{skill.level}%
										</span>
									</div>
									<div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
										<div
											className={`h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-1000 ease-out ${
												activeSkills[index] ? '' : 'w-0'
											}`}
											style={{
												width: activeSkills[index] ? `${skill.level}%` : '0%'
											}}
										/>
									</div>
								</div>
							))}
						</div>

						{/* Photo Card */}
						<div className="mt-12">
							<Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
								<CardContent className="p-0">
									<div className="relative">
										{/* Background gradient overlay */}
										<div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 z-10"></div>
										
										{/* Photo container */}
										<div className="relative h-80 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700">
											{!imageLoaded && (
												<div className="absolute inset-0 flex items-center justify-center bg-gray-200 dark:bg-gray-700">
													<div className="animate-pulse bg-gray-300 dark:bg-gray-600 w-full h-full flex items-center justify-center">
														<span className="text-gray-500 dark:text-gray-400">Loading...</span>
													</div>
												</div>
											)}
											<img 
												src="/guwe2.jpeg" 
												alt="Foto Profil Profesional" 
												className={`w-full h-full object-cover transition-all duration-700 hover:scale-105 ${
													imageLoaded ? 'opacity-100' : 'opacity-0'
												}`}
												onLoad={() => {
													console.log('Image loaded successfully');
													setImageLoaded(true);
												}}
												onError={(e) => {
													console.error('Failed to load image:', e);
													// Fallback: show placeholder or default image
													setImageLoaded(true); // Show container even if image fails
												}}
											/>
										</div>
										
										{/* Photo caption */}
										<div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 z-20">
											<h4 className="text-white font-semibold text-lg mb-1">Maliki Developer</h4>
											<p className="text-gray-200 text-sm">Full Stack Developer & UI/UX Enthusiast</p>
										</div>
									</div>
								</CardContent>
							</Card>
						</div>

						{/* Personal Info */}
						<div className="mt-8">
							<Card>
								<CardContent className="p-6">
									<h4 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
										Tentang Saya
									</h4>
									<p className="text-gray-600 dark:text-gray-300 leading-relaxed">
										Saya adalah seorang developer yang passionate dalam menciptakan solusi digital inovatif. 
										Dengan pengalaman lebih dari 4 tahun di industri teknologi, saya telah mengembangkan 
										berbagai aplikasi web dan mobile yang digunakan oleh ribuan pengguna. Saya selalu 
										antusias untuk belajar teknologi baru dan berbagi pengetahuan dengan komunitas developer.
									</p>
								</CardContent>
							</Card>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}