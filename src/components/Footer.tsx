
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-slate-200/60 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-950/20 text-center">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-500 font-medium">
          &copy; {currentYear} Krishna Chaurasia. All rights reserved.
        </p>

        <p className="font-sans text-xs sm:text-sm text-slate-400 dark:text-slate-650">
          Built with{" "}
          <span className="font-semibold text-slate-650 dark:text-slate-450 hover:text-primary-650 transition-colors">
            React
          </span>{" "}
          and{" "}
          <span className="font-semibold text-slate-650 dark:text-slate-450 hover:text-accent-650 transition-colors">
            Tailwind CSS
          </span>
          .
        </p>

      </div>
    </footer>
  );
}
