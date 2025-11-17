"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
   const [loading, setLoading] = useState(false);

   async function onSubmit(e: FormEvent<HTMLFormElement>) {
      e.preventDefault();
      const form = e.currentTarget;
      const data = {
         name: (form.elements.namedItem("name") as HTMLInputElement).value,
         email: (form.elements.namedItem("email") as HTMLInputElement).value,
         message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
      };

      setLoading(true);
      try {
         // TODO: send to your API route / server / email service
         // await fetch("/api/contact", { method: "POST", body: JSON.stringify(data) });
         console.log("contact data", data);
         form.reset();
         alert("Message sent!");
      } catch {
         alert("Failed to send. Try again.");
      } finally {
         setLoading(false);
      }
   }

   return (
      <form onSubmit={onSubmit} className="max-w-[560px] space-y-6 mx-auto">
         {/* Name */}
         <div className="space-y-2">
            <label htmlFor="name" className="block text-[var(--color-primary-text)] text-sm">
               Name
            </label>
            <input
               id="name"
               name="name"
               required
               placeholder="Your name"
               className="
            w-full h-12 rounded-xl
            bg-[color:var(--color-background)]
            text-white
            placeholder:text-[color:rgba(255,255,255,.45)]
            border border-[color:var(--color-border)]
            outline-none
            focus:border-[color:var(--color-link)]
            focus:ring-2 focus:ring-[color:var(--color-link)]/30
            px-4
          "
            />
         </div>

         {/* Email */}
         <div className="space-y-2">
            <label htmlFor="email" className="block text-[var(--color-primary-text)] text-sm">
               Email
            </label>
            <input
               id="email"
               name="email"
               type="email"
               required
               placeholder="your.email@example.com"
               className="
            w-full h-12 rounded-xl
            bg-[color:var(--color-background)]
            text-white
            placeholder:text-[color:rgba(255,255,255,.45)]
            border border-[color:var(--color-border)]
            outline-none
            focus:border-[color:var(--color-link)]
            focus:ring-2 focus:ring-[color:var(--color-link)]/30
            px-4
          "
            />
         </div>

         {/* Message */}
         <div className="space-y-2">
            <label htmlFor="message" className="block text-[var(--color-primary-text)] text-sm">
               Message
            </label>
            <textarea
               id="message"
               name="message"
               required
               placeholder="Your message..."
               rows={6}
               className="
            w-full rounded-xl
            bg-[color:var(--color-background)]
            text-white
            placeholder:text-[color:rgba(255,255,255,.45)]
            border border-[color:var(--color-border)]
            outline-none
            focus:border-[color:var(--color-link)]
            focus:ring-2 focus:ring-[color:var(--color-link)]/30
            px-4 py-3
            resize-none
          "
            />
         </div>

         {/* Submit */}
         <button
            type="submit"
            disabled={loading}
            className="
          w-full h-12 rounded-xl
          bg-[color:var(--color-link)]
          text-[color:var(--color-inverse-text)]
          font-semibold
          hover:opacity-95 active:opacity-90
          disabled:opacity-60 disabled:cursor-not-allowed
          transition
        "
         >
            {loading ? "Sending..." : "Send Message"}
         </button>
      </form>
   );
}
