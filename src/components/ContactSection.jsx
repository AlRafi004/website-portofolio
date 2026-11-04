import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { FaXTwitter, FaWhatsapp } from "react-icons/fa6";

export const ContactSection = () => {
  const { toast } = useToast();
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${formData.get("name")}`);
    const body = encodeURIComponent(`Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=rafijakson978@gmail.com&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    toast({ title: "Opening Gmail", description: "Review the pre-filled message and send it from your Gmail account." });
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 relative bg-transparent"
    >
      <div className="container mx-auto max-w-5xl relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-slate-800 dark:text-slate-100 drop-shadow-sm">
          Get In <span className="text-cyan-600 dark:text-cyan-400">Touch</span>
        </h2>

        <p className="text-center text-slate-700 dark:text-slate-200 mb-12 max-w-2xl mx-auto drop-shadow-sm">
          Interested in working together or need help with your project? Don’t
          hesitate to get in touch.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* LEFT SIDE */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6 text-slate-800 dark:text-slate-100 drop-shadow-sm">
              Contact Information
            </h3>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-cyan-500/20 dark:bg-cyan-400/20 backdrop-blur-sm border border-cyan-300/20">
                  <Mail className="h-6 w-6 text-cyan-700 dark:text-cyan-300" />
                </div>

                <a
                  href="mailto:rafijakson978@gmail.com"
                  className="text-slate-800 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors font-medium drop-shadow-sm"
                >
                  rafijakson978@gmail.com
                </a>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-cyan-500/20 dark:bg-cyan-400/20 backdrop-blur-sm border border-cyan-300/20">
                  <FaWhatsapp className="h-6 w-6 text-cyan-700 dark:text-cyan-300" />
                </div>

                <a
                  href="tel:+6285824512180"
                  className="text-slate-800 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors font-medium drop-shadow-sm"
                >
                  +62 858-2451-2180
                </a>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-cyan-500/20 dark:bg-cyan-400/20 backdrop-blur-sm border border-cyan-300/20">
                  <MapPin className="h-6 w-6 text-cyan-700 dark:text-cyan-300" />
                </div>

                <span className="text-slate-800 dark:text-slate-200 font-medium drop-shadow-sm">
                  Palangka Raya, Kalimantan Tengah, Indonesia
                </span>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="font-semibold mb-4 text-slate-800 dark:text-slate-100 drop-shadow-sm">
                Connect With Me
              </h4>

              <div className="flex justify-center space-x-4">
                <a
                  href="https://www.linkedin.com/in/muhammad-hadianur-al-rafi-883b34310/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/10 dark:bg-slate-900/30 backdrop-blur-md border border-white/20 dark:border-slate-700/50 text-slate-800 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 hover:-translate-y-1 hover:bg-white/20 dark:hover:bg-slate-800/50 transition-all duration-300 shadow-lg"
                >
                  <Linkedin size={22} />
                </a>

                <a
                  href="https://x.com/UtrZahU6wlOPOyv?t=dRipWtKQyVprAdSbhLwRLQ&s=08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/10 dark:bg-slate-900/30 backdrop-blur-md border border-white/20 dark:border-slate-700/50 text-slate-800 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 hover:-translate-y-1 hover:bg-white/20 dark:hover:bg-slate-800/50 transition-all duration-300 shadow-lg"
                >
                  <FaXTwitter size={22} />
                </a>

                <a
                  href="https://www.instagram.com/rafi_jakson/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/10 dark:bg-slate-900/30 backdrop-blur-md border border-white/20 dark:border-slate-700/50 text-slate-800 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 hover:-translate-y-1 hover:bg-white/20 dark:hover:bg-slate-800/50 transition-all duration-300 shadow-lg"
                >
                  <Instagram size={22} />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - FORM */}
          <div className="p-8 rounded-2xl bg-white/10 dark:bg-slate-900/40 backdrop-blur-lg border border-white/20 dark:border-slate-700/50 shadow-xl">
            <h3 className="text-2xl font-semibold mb-6 text-slate-800 dark:text-slate-100 drop-shadow-sm">
              Send a Message
            </h3>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2 text-slate-800 dark:text-slate-200"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl border border-white/30 dark:border-slate-600/50 bg-white/40 dark:bg-slate-900/50 backdrop-blur-md text-slate-900 dark:text-slate-100 placeholder:text-slate-600 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:bg-white/60 dark:focus:bg-slate-800/80 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2 text-slate-800 dark:text-slate-200"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 rounded-xl border border-white/30 dark:border-slate-600/50 bg-white/40 dark:bg-slate-900/50 backdrop-blur-md text-slate-900 dark:text-slate-100 placeholder:text-slate-600 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:bg-white/60 dark:focus:bg-slate-800/80 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2 text-slate-800 dark:text-slate-200"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 rounded-xl border border-white/30 dark:border-slate-600/50 bg-white/40 dark:bg-slate-900/50 backdrop-blur-md text-slate-900 dark:text-slate-100 placeholder:text-slate-600 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:bg-white/60 dark:focus:bg-slate-800/80 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className={cn(
                  "w-full flex items-center justify-center gap-2 px-6 py-3 mt-4 rounded-xl font-medium transition-all duration-300",
                  "bg-cyan-500/20 hover:bg-cyan-500/40 backdrop-blur-md border border-cyan-300/30 text-white shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.4)]"
                )}
              >
                Send via Gmail
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
