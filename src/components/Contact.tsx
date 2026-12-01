type ContactProps = {
  isDark: boolean;
};

function Contact({ isDark }: ContactProps) {
  const email = "mayanknarula26@gmail.com";

  return (
    <section
      id="contact"
      className={`px-5 py-24 ${
        isDark ? "bg-slate-950 text-white" : "bg-blue-100 text-slate-950"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div
          className={`rounded-3xl border px-6 py-16 text-center md:px-16 ${
            isDark
              ? "border-slate-800 bg-slate-900"
              : "border-blue-200 bg-white"
          }`}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
            04 / Get in touch
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Let's build something
            <span className="block text-blue-500">great together.</span>
          </h2>

          <p
            className={`mx-auto mt-6 max-w-xl text-base leading-relaxed ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            I'm always open to discussing new opportunities, interesting
            projects, and collaborations. Feel free to reach out.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={`mailto:${email}`}
              className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Let's talk ↗
            </a>

            <a
              href="/resume.pdf"
              download="Mayank-Narula-Resume.pdf"
              className={`rounded-full border px-8 py-3 font-semibold transition ${
                isDark
                  ? "border-slate-700 hover:bg-slate-800"
                  : "border-blue-200 hover:bg-blue-50"
              }`}
            >
              Download Resume ↓
            </a>
          </div>

          <div
            className={`mt-12 flex flex-wrap justify-center gap-7 text-sm font-medium ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            <a
              href="https://github.com/Mayanknarulaa"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-blue-500"
            >
              GitHub ↗
            </a>

            <a
              href="https://in.linkedin.com/in/mayank-narula"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-blue-500"
            >
              LinkedIn ↗
            </a>

            <a
              href={`mailto:${email}`}
              className="transition hover:text-blue-500"
            >
              Email ↗
            </a>
          </div>
        </div>

        <footer
          className={`mt-10 flex flex-col items-center justify-between gap-3 text-sm sm:flex-row ${
            isDark ? "text-slate-500" : "text-slate-600"
          }`}
        >
          <p>© {new Date().getFullYear()} Mayank Narula. All rights reserved.</p>
          <p>Designed<span className="text-blue-500"> ( )</span>{" "}& built<span className="text-blue-500">{" { }"}</span>{" "}with React and TypeScript.</p>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
