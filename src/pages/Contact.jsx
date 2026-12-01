import { useState } from "react";

const formEndpoint =
  import.meta.env.VITE_CONTACT_FORM_ENDPOINT ||
  "https://formsubmit.co/ajax/kalambekunal312@gmail.com";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email, and message.",
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          _subject: `New portfolio message from ${formData.name.trim()}`,
          _captcha: "false",
          _template: "table",
        }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      setStatus({
        type: "success",
        message: "Message sent successfully! I will reply soon.",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        message: "Your message could not be sent right now. Please email me directly at kalambekunal312@gmail.com.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="min-h-screen bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center sm:mb-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-blue-600 sm:text-base">
            Contact
          </p>
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl lg:text-6xl">
            Let&apos;s Work
            <span className="text-blue-600"> Together</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Interested in working together or have a question? Send a message and I will get back to you soon.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="rounded-3xl bg-slate-50 p-6 shadow-lg sm:p-8 lg:p-10">
            <h2 className="mb-8 text-2xl font-bold text-slate-900 sm:text-3xl">
              Contact Information
            </h2>

            <div className="space-y-8">
              <div>
                <p className="mb-2 font-semibold text-blue-600">Email</p>
                <a
                  href="mailto:kalambekunal312@gmail.com"
                  className="text-slate-700 transition hover:text-blue-600"
                >
                  kalambekunal312@gmail.com
                </a>
              </div>

              <div>
                <p className="mb-2 font-semibold text-blue-600">GitHub</p>
                <a
                  href="https://github.com/krunalkalambe"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-700 transition hover:text-blue-600"
                >
                  github.com/krunalkalambe
                </a>
              </div>

              <div>
                <p className="mb-2 font-semibold text-blue-600">LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/krunal-kalambe-4ab98b344?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-700 transition hover:text-blue-600"
                >
                  linkedin.com/in/krunal-kalambe
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-50 p-6 shadow-lg sm:p-8 lg:p-10">
            <h2 className="mb-8 text-2xl font-bold text-slate-900 sm:text-3xl">
              Send Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
                className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none transition focus:border-blue-600"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none transition focus:border-blue-600"
              />

              <textarea
                rows="6"
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full resize-none rounded-xl border border-slate-300 px-5 py-4 outline-none transition focus:border-blue-600"
              />

              {status.message ? (
                <div
                  className={`rounded-xl border px-4 py-3 text-sm ${
                    status.type === "success"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {status.message}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isSending}
                className="w-full rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;