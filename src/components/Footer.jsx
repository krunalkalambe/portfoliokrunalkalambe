function Footer() {
  return (
    <footer className="bg-slate-100 border-t border-slate-200">

      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row justify-between items-center gap-5">

          <div>

            <h2 className="text-2xl font-bold text-blue-600">
              Krunal Kalambe
            </h2>

            <p className="text-slate-600 mt-2">
              Java Full Stack Developer
            </p>

          </div>

          <div className="text-center md:text-right">

            <p className="text-slate-500">
              © 2026 All Rights Reserved.
            </p>

            <p className="text-slate-500 mt-1">
              Designed & Developed by Krunal Kalambe
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;