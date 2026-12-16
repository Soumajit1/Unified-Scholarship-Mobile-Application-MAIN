import LiquidBackground from "@/components/LiquidBackground";

export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen relative overflow-hidden">
      <LiquidBackground />
      {/* Left side: Liquid Orange Gradient & Branding */}
      <div className="hidden lg:flex flex-col items-center justify-center w-1/2 liquid-glass-dark text-white p-12 relative z-10 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white/15 blur-3xl animate-liquid-1 pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-amber-300/20 blur-3xl animate-liquid-2 pointer-events-none" />
        <div className="text-center space-y-6 relative z-10">
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/30 p-5 flex items-center justify-center shadow-2xl">
              <img 
                src="/assets/emblem.svg" 
                alt="Ashok Stambha - National Emblem of India" 
                className="w-full h-auto drop-shadow-md"
              />
            </div>
          </div>
          <h1 className="text-5xl font-bold leading-tight drop-shadow-sm">
            Unified Scholarship<br />Mobile Application
          </h1>
          <p className="text-xl opacity-90">
            Central &amp; West Bengal State Portal • Guided Assistant
          </p>
        </div>
      </div>

      {/* Right side: Form Container */}
      <div className="flex items-center justify-center w-full lg:w-1/2 p-8 relative z-10">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
