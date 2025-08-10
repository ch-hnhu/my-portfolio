import React, { useState } from "react";
import { Mail, Phone, MapPin, Github, Send, CheckCircle, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

const Contact = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		message: "",
	});
	const [isSubmitted, setIsSubmitted] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState("");

	// EmailJS configuration
	const EMAILJS_SERVICE_ID = "service_tako0w0skw";
	const EMAILJS_TEMPLATE_ID = "template_uwbd70i";
	const EMAILJS_PUBLIC_KEY = "M4CYGh2c4sHdpCiRI";

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setError("");

		try {
			// Send email using EmailJS
			const result = await emailjs.send(
				EMAILJS_SERVICE_ID,
				EMAILJS_TEMPLATE_ID,
				{
					from_name: formData.name,
					from_email: formData.email,
					message: formData.message,
				},
				EMAILJS_PUBLIC_KEY
			);

			setIsSubmitted(true);
			setFormData({ name: "", email: "", message: "" });
			setTimeout(() => setIsSubmitted(false), 5000);
		} catch (error) {
			console.error("Email sending failed:", error);
			setError("Failed to send message. Please try again or contact me directly.");
		} finally {
			setIsLoading(false);
		}
	};

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const contactInfo = [
		{
			icon: Mail,
			label: "Email",
			value: "hnhu.dev@gmail.com",
			href: "mailto:hnhu.dev@gmail.com",
			color: "emerald",
		},
		{
			icon: Phone,
			label: "Phone",
			value: "0777365083",
			href: "tel:0777365083",
			color: "blue",
		},
		{
			icon: Github,
			label: "GitHub",
			value: "github.com/ch-hnhu",
			href: "https://github.com/ch-hnhu",
			color: "purple",
		},
		{
			icon: MapPin,
			label: "Location",
			value: "Ho Chi Minh City, Vietnam",
			href: "#",
			color: "orange",
		},
	];

	const colorVariants = {
		emerald: "bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400",
		blue: "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400",
		purple: "bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400",
		orange: "bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400",
	};

	return (
		<section id='contact' className='py-20 bg-gray-50 dark:bg-gray-800'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='text-center mb-16'>
					<h2 className='text-4xl font-bold text-gray-900 dark:text-white mb-4'>
						Let's Connect
					</h2>
					<p className='text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto'>
						Ready to collaborate on your next project? Let's build something great
						together!
					</p>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
					{/* Contact Information */}
					<div className='space-y-8'>
						<div>
							<h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-6'>
								Get in Touch
							</h3>
							<p className='text-gray-600 dark:text-gray-300 mb-8'>
								I'm always interested in hearing about new projects and
								opportunities. Whether you're looking for a developer, want to
								collaborate, or just want to say hi, I'd love to hear from you.
							</p>
						</div>

						<div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
							{contactInfo.map((info, index) => {
								const Icon = info.icon;
								const colorClass =
									colorVariants[info.color as keyof typeof colorVariants];

								return (
									<a
										key={index}
										href={info.href}
										target={info.href.startsWith("http") ? "_blank" : undefined}
										rel={
											info.href.startsWith("http")
												? "noopener noreferrer"
												: undefined
										}
										className='flex items-center space-x-4 p-4 bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1'>
										<div
											className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass}`}>
											<Icon className='w-6 h-6' />
										</div>
										<div>
											<p className='text-sm text-gray-500 dark:text-gray-400'>
												{info.label}
											</p>
											<p className='font-medium text-gray-900 dark:text-white'>
												{info.value}
											</p>
										</div>
									</a>
								);
							})}
						</div>

						{/* CTA Message */}
						<div className='bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-white'>
							<h4 className='text-xl font-bold mb-2'>
								Let's build something great together!
							</h4>
							<p className='text-emerald-100'>
								I'm excited to work on innovative projects and contribute to
								meaningful digital experiences.
							</p>
						</div>
					</div>

					{/* Contact Form */}
					<div className='bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg'>
						<h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-6'>
							Send Message
						</h3>

						{isSubmitted && (
							<div className='mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center space-x-2'>
								<CheckCircle className='h-5 w-5 text-green-600 dark:text-green-400' />
								<span className='text-green-700 dark:text-green-300'>
									Message sent successfully! I'll get back to you soon.
								</span>
							</div>
						)}

						{error && (
							<div className='mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center space-x-2'>
								<AlertCircle className='h-5 w-5 text-red-600 dark:text-red-400' />
								<span className='text-red-700 dark:text-red-300'>{error}</span>
							</div>
						)}

						<form onSubmit={handleSubmit} className='space-y-6'>
							<div>
								<label
									htmlFor='name'
									className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
									Your Name
								</label>
								<input
									type='text'
									id='name'
									name='name'
									value={formData.name}
									onChange={handleInputChange}
									required
									className='w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-200'
									placeholder='Enter your name'
								/>
							</div>

							<div>
								<label
									htmlFor='email'
									className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
									Email Address
								</label>
								<input
									type='email'
									id='email'
									name='email'
									value={formData.email}
									onChange={handleInputChange}
									required
									className='w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-200'
									placeholder='Enter your email'
								/>
							</div>

							<div>
								<label
									htmlFor='message'
									className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
									Message
								</label>
								<textarea
									id='message'
									name='message'
									rows={5}
									value={formData.message}
									onChange={handleInputChange}
									required
									className='w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-200 resize-none'
									placeholder='Tell me about your project or just say hello!'></textarea>
							</div>

							<button
								type='submit'
								disabled={isLoading}
								className={`w-full flex items-center justify-center px-8 py-3 font-medium rounded-lg transition-all duration-300 shadow-lg ${
									isLoading
										? "bg-gray-400 cursor-not-allowed"
										: "bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 transform hover:scale-105"
								}`}>
								{isLoading ? (
									<>
										<div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2'></div>
										Sending...
									</>
								) : (
									<>
										<Send className='mr-2 h-5 w-5' />
										Send Message
									</>
								)}
							</button>
						</form>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Contact;
