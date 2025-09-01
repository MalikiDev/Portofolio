"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface FormData {
	name: string;
	email: string;
	subject: string;
	message: string;
}

interface FormErrors {
	name?: string;
	email?: string;
	subject?: string;
	message?: string;
}

export default function ContactSection() {
	const [formData, setFormData] = useState<FormData>({
		name: '',
		email: '',
		subject: '',
		message: ''
	});
	const [errors, setErrors] = useState<FormErrors>({});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

	const validateForm = (): boolean => {
		const newErrors: FormErrors = {};

		if (!formData.name.trim()) {
			newErrors.name = 'Nama wajib diisi';
		}

		if (!formData.email.trim()) {
			newErrors.email = 'Email wajib diisi';
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
			newErrors.email = 'Format email tidak valid';
		}

		if (!formData.subject.trim()) {
			newErrors.subject = 'Subjek wajib diisi';
		}

		if (!formData.message.trim()) {
			newErrors.message = 'Pesan wajib diisi';
		} else if (formData.message.trim().length < 10) {
			newErrors.message = 'Pesan minimal 10 karakter';
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleInputChange = (field: keyof FormData, value: string) => {
		setFormData(prev => ({ ...prev, [field]: value }));
		// Clear error when user starts typing
		if (errors[field]) {
			setErrors(prev => ({ ...prev, [field]: undefined }));
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		
		if (!validateForm()) {
			return;
		}

		setIsSubmitting(true);
		setSubmitStatus('idle');

		try {
			// Simulate API call
			await new Promise(resolve => setTimeout(resolve, 2000));
			
			// In real implementation, you would send the data to your backend
			console.log('Form submitted:', formData);
			
			setSubmitStatus('success');
			setFormData({ name: '', email: '', subject: '', message: '' });
		} catch (error) {
			setSubmitStatus('error');
		} finally {
			setIsSubmitting(false);
		}
	};

	const contactInfo = [
		{
			icon: <Mail className="h-6 w-6" />,
			label: 'Email',
			value: 'satset443@gmail.com',
			href: 'mailto:satset443@gmail.com'
		},
		{
			icon: <Phone className="h-6 w-6" />,
			label: 'Telepon',
			value: '+62 838 4342 6015',
			href: 'tel:+6283843426015'
		},
		{
			icon: <MapPin className="h-6 w-6" />,
			label: 'Lokasi',
			value: 'Lamongan, Indonesia',
			href: '#'
		}
	];

	return (
		<section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900">
			<div className="container mx-auto px-4">
				{/* Section Header */}
				<div className="text-center mb-16">
					<h2 className="text-4xl md:text-5xl font-bold mb-4">
						<span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
							Hubungi Saya
						</span>
					</h2>
					<p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
						Ada proyek menarik? Mari diskusikan bagaimana saya bisa membantu mewujudkannya
					</p>
				</div>

				<div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
					{/* Contact Info */}
					<div className="space-y-8">
						<div>
							<h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
								Mari Berkolaborasi
							</h3>
							<p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
								Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif, atau peluang 
								untuk menjadi bagian dari visi Anda. Jangan ragu untuk menghubungi saya!
							</p>
						</div>

						{/* Contact Information */}
						<div className="space-y-6">
							{contactInfo.map((info, index) => (
								<div key={index} className="flex items-center space-x-4 group">
									<div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
										{info.icon}
									</div>
									<div>
										<p className="text-sm text-gray-500 dark:text-gray-400">{info.label}</p>
										{info.href !== '#' ? (
											<a
												href={info.href}
												className="text-gray-900 dark:text-white font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
											>
												{info.value}
											</a>
										) : (
											<p className="text-gray-900 dark:text-white font-medium">{info.value}</p>
										)}
									</div>
								</div>
							))}
						</div>

						{/* Response Time */}
						<Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border-blue-200 dark:border-blue-800">
							<CardContent className="p-6">
								<h4 className="font-semibold text-gray-900 dark:text-white mb-2">
									Waktu Respons
								</h4>
								<p className="text-gray-600 dark:text-gray-300 text-sm">
									Saya biasanya merespons dalam 24 jam. Untuk proyek mendesak, 
									silakan hubungi langsung via WhatsApp.
								</p>
							</CardContent>
						</Card>
					</div>

					{/* Contact Form */}
					<Card className="shadow-xl">
						<CardContent className="p-8">
							<form onSubmit={handleSubmit} className="space-y-6">
								{/* Name */}
								<div className="space-y-2">
									<Label htmlFor="name" className="text-sm font-medium">
										Nama Lengkap *
									</Label>
									<Input
										id="name"
										type="text"
										value={formData.name}
										onChange={(e) => handleInputChange('name', e.target.value)}
										placeholder="Masukkan nama lengkap Anda"
										className={`transition-all duration-300 ${errors.name ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
									/>
									{errors.name && (
										<p className="text-red-500 text-sm flex items-center gap-1">
											<AlertCircle className="h-4 w-4" />
											{errors.name}
										</p>
									)}
								</div>

								{/* Email */}
								<div className="space-y-2">
									<Label htmlFor="email" className="text-sm font-medium">
										Email *
									</Label>
									<Input
										id="email"
										type="email"
										value={formData.email}
										onChange={(e) => handleInputChange('email', e.target.value)}
										placeholder="nama@email.com"
										className={`transition-all duration-300 ${errors.email ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
									/>
									{errors.email && (
										<p className="text-red-500 text-sm flex items-center gap-1">
											<AlertCircle className="h-4 w-4" />
											{errors.email}
										</p>
									)}
								</div>

								{/* Subject */}
								<div className="space-y-2">
									<Label htmlFor="subject" className="text-sm font-medium">
										Subjek *
									</Label>
									<Input
										id="subject"
										type="text"
										value={formData.subject}
										onChange={(e) => handleInputChange('subject', e.target.value)}
										placeholder="Subjek pesan Anda"
										className={`transition-all duration-300 ${errors.subject ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
									/>
									{errors.subject && (
										<p className="text-red-500 text-sm flex items-center gap-1">
											<AlertCircle className="h-4 w-4" />
											{errors.subject}
										</p>
									)}
								</div>

								{/* Message */}
								<div className="space-y-2">
									<Label htmlFor="message" className="text-sm font-medium">
										Pesan *
									</Label>
									<textarea
										id="message"
										rows={5}
										value={formData.message}
										onChange={(e) => handleInputChange('message', e.target.value)}
										placeholder="Ceritakan tentang proyek atau ide Anda..."
										className={`w-full px-3 py-2 border rounded-md shadow-sm transition-all duration-300 resize-none focus:outline-none focus:ring-2 focus:ring-offset-2 ${errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-500'} dark:bg-gray-800 dark:text-white`}
									/>
									{errors.message && (
										<p className="text-red-500 text-sm flex items-center gap-1">
											<AlertCircle className="h-4 w-4" />
											{errors.message}
										</p>
									)}
									<p className="text-xs text-gray-500 dark:text-gray-400">
										{formData.message.length}/500 karakter
									</p>
								</div>

								{/* Submit Status */}
								{submitStatus === 'success' && (
									<div className="p-4 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
										<div className="flex items-center gap-2 text-green-800 dark:text-green-200">
											<CheckCircle className="h-5 w-5" />
											<p className="font-medium">Pesan berhasil dikirim!</p>
										</div>
										<p className="text-green-700 dark:text-green-300 text-sm mt-1">
											Terima kasih atas pesan Anda. Saya akan merespons dalam 24 jam.
										</p>
									</div>
								)}

								{submitStatus === 'error' && (
									<div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
										<div className="flex items-center gap-2 text-red-800 dark:text-red-200">
											<AlertCircle className="h-5 w-5" />
											<p className="font-medium">Gagal mengirim pesan</p>
										</div>
										<p className="text-red-700 dark:text-red-300 text-sm mt-1">
											Terjadi kesalahan. Silakan coba lagi atau hubungi langsung via email.
										</p>
									</div>
								)}

								{/* Submit Button */}
								<Button
									type="submit"
									disabled={isSubmitting}
									className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
								>
									{isSubmitting ? (
										<div className="flex items-center justify-center gap-2">
											<div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
											Mengirim...
										</div>
									) : (
										<div className="flex items-center justify-center gap-2">
											<Send className="h-4 w-4" />
											Kirim Pesan
										</div>
									)}
								</Button>
							</form>
						</CardContent>
					</Card>
				</div>
			</div>
		</section>
	);
}