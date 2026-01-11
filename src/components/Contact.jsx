import { useRef } from "react";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

export default function Contact() {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "portfolio_service",     // 🔴 your service ID
        "template_3210faw",    // 🔴 your template ID
        formRef.current,
        "WA5HF2k8MXj83Z8Ff"    // 🔴 your public key
      )
      .then(
        () => {
          Swal.fire({
            icon: "success",
            title: "Message Sent!",
            text: "Thank you for contacting me. I will reply soon.",
            confirmButtonColor: "#6366f1",
            background: "#0b0f1a",
            color: "#ffffff",
          });

          formRef.current.reset();
        },
        (error) => {
          Swal.fire({
            icon: "error",
            title: "Oops!",
            text: "Something went wrong. Please try again.",
            confirmButtonColor: "#ef4444",
            background: "#0b0f1a",
            color: "#ffffff",
          });

          formRef.current.reset();
          // console.error(error.text);
        }
      );
  };

  return (
    <section
      id="contact"
      className="relative w-full px-4 py-20 md:px-12 text-white overflow-hidden cursor-default"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.15),transparent_60%)]" />

      {/* Heading */}
      <div className="max-w-5xl mx-auto text-center mb-14">
        <h2 className="text-3xl md:text-5xl font-bold bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Contact Me
        </h2>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
          Let’s build something great together. Feel free to reach out.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 hover:border-indigo-400/40 transition">
            <Mail className="text-indigo-400 mb-4" />
            <p className="text-sm text-gray-400">Email</p>
            <a 
            href="mailto:mvmayank940@gmail.com" target="_blank" rel="noreferrer"
            className="mt-1 font-medium">mvmayank940@gmail.com</a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 hover:border-purple-400/40 transition">
            <Phone className="text-purple-400 mb-4" />
            <p className="text-sm text-gray-400">Phone</p>
            <a href="tel:+91 78989 43684" target="_blank" rel="noreferrer"
            className="mt-1 font-medium">+91 78989 43684</a>
          </div>

          <a
            href="https://www.linkedin.com/in/mayankverma003"
            target="_blank"
            rel="noreferrer"
            className="relative group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 flex items-center gap-4 hover:border-blue-400/40 transition"
          >
            <Linkedin className="text-blue-400" />
            <div>
              <p className="text-sm font-semibold tracking-wider text-gray-400">LinkedIn</p>
            </div>
           {/* Tooltip */}
           <span className="pointer-events-none absolute -top-10 scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200 rounded-lg border border-white/10 bg-[#0b0f1a]/90 px-3 py-1 text-xs text-gray-200 shadow-lg">
            Open LinkedIn Profile
           </span>
          </a>
          <a
            href="https://github.com/webdev-mayank"
            target="_blank"
            rel="noreferrer"
            className="relative group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 flex items-center gap-4 hover:border-blue-400/40 transition"
          >
            <Github className="text-gray-300 w-6 h-6" />
            <div>
              <p className="text-sm font-semibold tracking-wider text-gray-400">GitHub</p>
            </div>
           {/* Tooltip */}
           <span className="pointer-events-none absolute -top-10 scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200 rounded-lg border border-white/10 bg-[#0b0f1a]/90 px-3 py-1 text-xs text-gray-200 shadow-lg">
            Open GitHub Profile
           </span>
          </a>
        </div>

        {/* Form */}
        <form
          ref={formRef}
          onSubmit={sendEmail}
          className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 md:p-8 space-y-5"
        >
          <h3 className="text-xl font-semibold">Send me a message</h3>

          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            required
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-indigo-400/50"
          />

          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            required
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-indigo-400/50"
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm resize-none focus:outline-none focus:border-indigo-400/50"
          />

          <button
            type="submit"
            className="w-full rounded-xl py-3 text-sm font-medium bg-linear-to-r from-indigo-500 to-purple-500 hover:opacity-90 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
