export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-white border-t border-zinc-100 py-16 text-black select-none">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left w-full">
        
        {/* Left ID Column */}
        <div>
          <h4 className="font-display font-black text-sm tracking-tight text-black">
            CONRAD VICTOR BUBERWA
          </h4>
          <p className="font-mono text-[8px] text-zinc-400 uppercase tracking-widest mt-1">
            Software Engineer / Founder
          </p>
        </div>

        {/* Center Aesthetic note */}
        <div className="text-[10px] font-mono text-zinc-400">
          <span>Designed with architectural honesty. Built in Dar es Salaam, TZ.</span>
        </div>

        {/* Right back component */}
        <div>
          <button
            onClick={handleScrollToTop}
            className="text-[10px] font-mono uppercase tracking-widest border border-zinc-200 hover:border-black px-5 py-2 rounded-full cursor-pointer transition-colors"
          >
            Top ↑
          </button>
        </div>
        
      </div>
    </footer>
  );
}
