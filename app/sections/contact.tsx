'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/section-wrapper';
import { SectionHeading } from '@/components/section-heading';
import { GlassCard } from '@/components/glass-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Github, Linkedin, Send, LoaderCircle, CheckCircle2 } from 'lucide-react';

const contactInfo = [
	{
		icon: Github,
		label: 'GitHub',
		value: 'github.com/TinoJp',
		href: 'https://github.com/TinoJp',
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
	const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setIsSubmitting(true);
		setStatus(null);

		const form = event.currentTarget;
		const formData = new FormData(form);

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: formData.get('name'),
					email: formData.get('email'),
					subject: formData.get('subject'),
					message: formData.get('message'),
					website: formData.get('website'),
				}),
			});

			const data = await response.json();

			if (!response.ok) {
				setStatus({ type: 'error', message: data.error || 'Your message could not be sent.' });
				return;
			}

			form.reset();
			setStatus({ type: 'success', message: 'Your message was sent successfully.' });
		} catch {
			setStatus({ type: 'error', message: 'Unable to connect. Please try again.' });
		} finally {
			setIsSubmitting(false);
		}
	}

	return (
		<SectionWrapper id="contact" className="relative">
			<div className="max-w-7xl mx-auto">
				<SectionHeading
					title="Contact"
					subtitle="I am open to internship, collaboration, and other learning opportunities"
				/>

				<div className="grid lg:grid-cols-2 gap-12">
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
					>
						<h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
						<p className="text-muted-foreground mb-8 leading-relaxed">
							I am a Computer Engineering student interested in backend development and
							cybersecurity. If you have an internship opportunity, a technical project,
							or would like to exchange ideas, feel free to contact me.
						</p>

						<div className="space-y-4">
							{contactInfo.map((item, index) => (
								<motion.a
									key={item.label}
									href={item.href}
									target={item.href.startsWith('http') ? '_blank' : undefined}
									rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{ duration: 0.4, delay: index * 0.1 }}
									className="flex items-center gap-4 p-4 rounded-xl glass hover:border-cyan-500/30 transition-all group"
								>
									<div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 group-hover:scale-110 transition-transform">
										<item.icon className="w-5 h-5 text-cyan-400" aria-hidden="true" />
									</div>
									<div>
										<p className="text-sm text-muted-foreground">{item.label}</p>
										<p className="font-medium">{item.value}</p>
									</div>
								</motion.a>
							))}
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
					>
						<GlassCard glow="cyan" className="p-8 h-full">
							<div className="p-4 rounded-full bg-cyan-500/10 w-fit mb-5">
								<Mail className="w-8 h-8 text-cyan-400" aria-hidden="true" />
							</div>
							<h3 className="text-xl font-bold mb-2">Send a message</h3>
							<p className="text-muted-foreground mb-6 text-sm">
								Fill out the form and your message will be delivered directly.
							</p>

							<form onSubmit={handleSubmit} className="space-y-4">
								<div className="grid sm:grid-cols-2 gap-4">
									<div>
										<label htmlFor="contact-name" className="mb-2 block text-sm font-medium">
											Name
										</label>
										<Input
											id="contact-name"
											name="name"
											type="text"
											minLength={2}
											maxLength={80}
											required
											autoComplete="name"
											placeholder="Your name"
											className="bg-transparent border-0 focus:ring-0 focus:outline-none"
										/>
									</div>
									<div>
										<label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
											Email
										</label>
										<Input
											id="contact-email"
											name="email"
											type="email"
											maxLength={254}
											required
											autoComplete="email"
											placeholder="you@example.com"
											className="bg-transparent border-0 focus:ring-0 focus:outline-none"
										/>
									</div>
								</div>

								<div>
									<label htmlFor="contact-subject" className="mb-2 block text-sm font-medium">
										Subject
									</label>
									<Input
										id="contact-subject"
										name="subject"
										type="text"
										minLength={3}
										maxLength={150}
										required
										placeholder="What would you like to discuss?"
										className="bg-transparent border-0 focus:ring-0 focus:outline-none"
									/>
								</div>

								<div>
									<label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
										Message
									</label>
									<Textarea
										id="contact-message"
										name="message"
										minLength={10}
										maxLength={4000}
										required
										rows={5}
										placeholder="Write your message here..."
										className="bg-transparent border-0 focus:ring-0 focus:outline-none"
									/>
								</div>

								<input
									name="website"
									type="text"
									tabIndex={-1}
									autoComplete="off"
									aria-hidden="true"
									className="hidden"
								/>

								{status && (
									<div
										role="status"
										className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
											status.type === 'success'
												? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
												: 'border-red-500/30 bg-red-500/10 text-red-400'
										}`}
									>
										{status.type === 'success' && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
										{status.message}
									</div>
								)}

								<Button
									type="submit"
									size="lg"
									disabled={isSubmitting}
									className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
								>
									{isSubmitting ? (
										<LoaderCircle className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
									) : (
										<Send className="mr-2 h-4 w-4" aria-hidden="true" />
									)}
									{isSubmitting ? 'Sending...' : 'Send message'}
								</Button>
							</form>
						</GlassCard>
					</motion.div>
				</div>
			</div>
		</SectionWrapper>
	);
}
