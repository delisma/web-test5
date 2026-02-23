export function Footer() {
  return (
    <footer className="bg-[#050505] text-white pt-24 pb-12 px-6 md:px-16 rounded-t-[4rem] relative z-20 mt-[-4rem]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20 border-b border-white/10 pb-16">
          <div className="md:col-span-4 flex flex-col items-start gap-8">
            <div className="font-heading font-bold text-2xl tracking-tight">T4 Canvas</div>
            <p className="font-heading text-white/50 text-sm max-w-xs leading-relaxed">
              The precision power user interface for generating images powered by biological data, abstract modeling, and raw fidelity.
            </p>
            <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10 mt-auto">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-data text-xs text-emerald-400 tracking-wider">SYSTEM OPERATIONAL</span>
            </div>
          </div>
          
          <div className="md:col-span-2 md:col-start-7">
            <h4 className="font-heading font-bold text-sm mb-6 text-white/40 uppercase tracking-widest">Platform</h4>
            <ul className="space-y-4 font-heading text-sm text-white/80">
              <li><a href="#" className="hover:text-white transition-colors">Models</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-heading font-bold text-sm mb-6 text-white/40 uppercase tracking-widest">Company</h4>
            <ul className="space-y-4 font-heading text-sm text-white/80">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-heading font-bold text-sm mb-6 text-white/40 uppercase tracking-widest">Legal</h4>
            <ul className="space-y-4 font-heading text-sm text-white/80">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">License</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 font-heading text-sm text-white/40">
          <div>&copy; {new Date().getFullYear()} T4 Canvas. All rights reserved.</div>
          <div className="font-data text-xs">v2.0.4-rc.1</div>
        </div>
      </div>
    </footer>
  );
}
