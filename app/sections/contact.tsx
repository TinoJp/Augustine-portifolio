'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/section-wrapper';
import { SectionHeading } from '@/components/section-heading';
import { GlassCard } from '@/components/glass-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle } from 'lucide-react';

const contactInfo = [
	{
		icon: Mail,
		label: 'Email',
		value: 'johnaugustine900@gmail.com',
		href: 'mailto:johnaugustine900@gmail.com',
	},
	{
		icon: Phone,
		label: 'Phone',
		value: '+255 757 737 713',
		href: 'tel:+255 757 737 713 ',
	},
	{
		icon: MapPin,
		label: 'Location',
		value: 'Magomeni Dar es salaam, Tanzania',
		href: '#',
	},
	{
		icon: Github,
		label: 'GitHub',
		value: 'github.com/engineer',
		href: 'https://github.com/magesa01',
	},
	{
		icon: Linkedin,
		label: 'LinkedIn',
		value: 'linkedin.com/in/augustine-john-b052a435b',
		href: 'https://linkedin.com/in/augustine-john-b052a435b',
	},
];

export function Contact() {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSubmitted, setIsSubmitted] = useState(false);
	const [error, setError] = useState('');
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		subject: '',
		message: '',
		website: '',
	});

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');

		const name = formData.name.trim();
		const email = formData.email.trim();
		const subject = formData.subject.trim();
		const message = formData.message.trim();

		if (
			name.length < 2 ||
			!/^\S+@\S+\.\S+$/.test(email) ||
			subject.length < 3 ||
			message.length < 10
		) {
			setError(
				'Please provide a valid name, email, subject, and message (at least 10 characters).'
			);
			return;
		}

		setIsSubmitting(true);
		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name,
					email,
					subject,
					message,
					website: formData.website,
				}),
			});
			const result = await response.json();

			if (!response.ok || !result.success) {
				throw new Error(result.error || 'The message could not be sent.');
			}

			setIsSubmitted(true);
			setFormData({
				name: '',
				email: '',
				subject: '',
				message: '',
				website: '',
			});
		} catch (submitError) {
			setError(
				submitError instanceof Error
					? submitError.message
					: 'The message could not be sent.'
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<SectionWrapper id="contact" className="relative">
			<div className="max-w-7xl mx-auto">
				<SectionHeading
					title="Contact"
					subtitle="Let's connect and discuss opportunities"
				/>

				<div className="grid lg:grid-cols-2 gap-12">
					{/* Contact Info */}
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
					>
						<h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
						<p className="text-muted-foreground mb-8 leading-relaxed">
							I am always open to discussing new opportunities, interesting projects,
							or just having a chat about technology. Whether you are looking for a
							backend developer, have a project in mind, or want to talk about
							cybersecurity, feel free to reach out.
						</p>

						<div className="space-y-4">
							{contactInfo.map((item, index) => (
								<motion.a
									key={item.label}
									href={item.href}
									target={item.href.startsWith('http') ? '_blank' : undefined}
									rel={
										item.href.startsWith('http')
											? 'noopener noreferrer'
											: undefined
									}
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{ duration: 0.4, delay: index * 0.1 }}
									className="flex items-center gap-4 p-4 rounded-xl glass hover:border-cyan-500/30 transition-all group"
								>
									<div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 group-hover:scale-110 transition-transform">
										<item.icon className="w-5 h-5 text-cyan-400" />
									</div>
									<div>
										<p className="text-sm text-muted-foreground">
											{item.label}
										</p>
										<p className="font-medium">{item.value}</p>
									</div>
								</motion.a>
							))}
						</div>
					</motion.div>

					{/* Contact Form */}
					<motion.div
						initial={{ opacity: 0, x: 30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
					>
						<GlassCard glow="cyan" className="p-8">
							{isSubmitted ? (
								<motion.div
									initial={{ opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									className="flex flex-col items-center justify-center py-12 text-center"
								>
									<div className="p-4 rounded-full bg-green-500/20 mb-4">
										<CheckCircle className="w-12 h-12 text-green-400" />
									</div>
									<h3 className="text-xl font-bold mb-2">Message Sent!</h3>
									<p className="text-muted-foreground">
										Thank you for reaching out. I&apos;ll get back to you soon.
									</p>
								</motion.div>
							) : (
								<form onSubmit={handleSubmit} className="space-y-6">
									<div className="grid sm:grid-cols-2 gap-4">
										<div className="space-y-2">
											<label
												htmlFor="name"
												className="text-sm font-medium"
											>
												Name
											</label>
											<Input
												id="name"
												placeholder="John Doe"
												value={formData.name}
												onChange={(e) =>
													setFormData({
														...formData,
														name: e.target.value,
													})
												}
												required
												className="bg-background/50 border-border/50 focus:border-cyan-500/50"
											/>
										</div>
										<div className="space-y-2">
											<label
												htmlFor="email"
												className="text-sm font-medium"
											>
												Email
											</label>
											<Input
												id="email"
												type="email"
												placeholder="john@example.com"
												value={formData.email}
												onChange={(e) =>
													setFormData({
														...formData,
														email: e.target.value,
													})
												}
												required
												className="bg-background/50 border-border/50 focus:border-cyan-500/50"
											/>
										</div>
									</div>

									<div className="space-y-2">
										<label
											htmlFor="subject"
											className="text-sm font-medium"
										>
											Subject
										</label>
										<Input
											id="subject"
											placeholder="Project Collaboration"
											value={formData.subject}
											onChange={(e) =>
												setFormData({
													...formData,
													subject: e.target.value,
												})
											}
											required
											className="bg-background/50 border-border/50 focus:border-cyan-500/50"
										/>
									</div>

									<div className="space-y-2">
										<label
											htmlFor="message"
											className="text-sm font-medium"
										>
											Message
										</label>
										<Textarea
											id="message"
											placeholder="Tell me about your project or opportunity..."
											value={formData.message}
											onChange={(e) =>
												setFormData({
													...formData,
													message: e.target.value,
												})
											}
											required
											rows={5}
											className="bg-background/50 border-border/50 focus:border-cyan-500/50 resize-none"
										/>
									</div>

									{/* Honeypot field */}
									<div className="hidden">
										<label htmlFor="website" className="text-sm font-medium">
											Website
										</label>
										<Input
											id="website"
											placeholder="https://"
											value={formData.website}
											onChange={(e) =>
												setFormData({
													...formData,
													website: e.target.value,
												})
											}
											className="bg-background/50 border-border/50 focus:border-cyan-500/50"
										/>
									</div>

									{error && (
										<p className="text-red-500 text-sm">{error}</p>
									)}

									<Button
										type="submit"
										size="lg"
										disabled={isSubmitting}
										className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-xl"
									>
										{isSubmitting ? (
											<span className="animate-pulse">Sending...</span>
										) : (
											<>
												<Send className="w-4 h-4 mr-2" />
												Send Message
											</>
										)}
									</Button>
								</form>
							)}
						</GlassCard>
					</motion.div>
				</div>
			</div>
		</SectionWrapper>
	);
}
