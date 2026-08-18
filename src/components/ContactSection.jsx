import { Mail, MapPin, Phone, Send } from "lucide-react";

export const ContactSection = () => {
    const handleSendEmail = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const name = formData.get("name");
        const email = formData.get("email");
        const message = formData.get("message");

        // Construct the mailto link with pre-filled subject and body
        const mailtoLink = `mailto:loganbishoff@icloud.com?subject=New Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(
            `From: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        )}`;
        
        window.location.href = mailtoLink;
    };

    return (
        <section id="Contact" className="py-24 px-4 md:px-24 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Get <span className="text-primary">In Touch</span>
                </h2> 

                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Any questions feel free to reach out
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Left Column: Contact Details */}
                    <div className="space-y-8"> 
                        <h3 className="text-xl font-semibold mb-6">
                            Contact Information
                        </h3>

                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Mail className="text-primary h-6 w-6"/>
                                </div>
                                <div>
                                    <h4 className="font-medium">Email</h4>
                                    <a 
                                        href="mailto:loganbishoff@icloud.com" 
                                        className="text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        loganbishoff@icloud.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Phone className="text-primary h-6 w-6"/>
                                </div>
                                <div>
                                    <h4 className="font-medium">Phone</h4>
                                    <a 
                                        href="tel:6124305176" 
                                        className="text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        (612) 430-5176
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <MapPin className="text-primary h-6 w-6"/>
                                </div>
                                <div>
                                    <h4 className="font-medium">Location</h4>
                                    <span className="text-muted-foreground">
                                        Madison, WI
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="bg-card p-8 rounded-xl border border-border/50 shadow-xs">
                        <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
                        <form onSubmit={handleSendEmail} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2">
                                    Your Name
                                </label>
                                <input 
                                    type="text" 
                                    id="name" 
                                    name="name" 
                                    required 
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary text-sm"
                                    placeholder="Jane Doe"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2">
                                    Your Email
                                </label>
                                <input 
                                    type="email" 
                                    id="email" 
                                    name="email" 
                                    required 
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary text-sm"
                                    placeholder="jane@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium mb-2">
                                    Your Message
                                </label>
                                <textarea 
                                    id="message" 
                                    name="message" 
                                    rows="5"
                                    required 
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary text-sm resize-none"
                                    placeholder="Hi Logan, I'd love to connect..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3 px-6 rounded-md bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
                            >
                                <Send className="w-4 h-4" />
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};