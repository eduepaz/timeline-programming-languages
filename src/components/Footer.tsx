export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-dark border-t border-white/5 py-8 mt-auto">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <p className="text-zinc-500 text-sm text-center md:text-left">
          &copy; {currentYear} Eduardo Paz. Desenvolvido para fins acadêmicos.
        </p>

        <div className="flex gap-8 text-sm">
          <a 
            href="https://github.com/eduepaz" 
            className="relative group text-zinc-400 hover:text-white transition-colors duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand transition-all duration-300 group-hover:w-full rounded-full"></span>
          </a>
          
          <a 
            href="https://www.linkedin.com/in/eduepaz" 
            className="relative group text-zinc-400 hover:text-white transition-colors duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand transition-all duration-300 group-hover:w-full rounded-full"></span>
          </a>
        </div>

      </div>
    </footer>
  );
}
