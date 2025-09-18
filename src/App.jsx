import React from 'react';
import './App.css';
import heroImage from './assets/hero-image.png';

const ParticleBackground = () => {
  return (
    <div className="particles">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="particle" />
      ))}
    </div>
  );
};

const Badge = ({ icon, text }) => (
  <div className="glassmorphism rounded-lg px-4 py-2 flex items-center gap-2 text-white text-sm font-medium fade-in-up fade-in-up-delay-1">
    <span>{icon}</span>
    <span>{text}</span>
  </div>
);

const NeonButton = ({ children, className = "", ...props }) => (
  <button 
    className={`neon-button text-black font-bold py-4 px-8 rounded-lg transition-all duration-300 ${className}`}
    {...props}
  >
    {children}
  </button>
);

function App() {
  return (
    <div className="min-h-screen cyberpunk-bg text-white font-inter">
      <ParticleBackground />
      
      {/* Header */}
      <header className="relative z-10 flex justify-between items-center p-6 lg:p-8">
        <div className="fade-in-up">
          <div className="text-xl font-bold text-white mb-1">
            🧠 ENGENHARIA DE DADOS
          </div>
          <div className="text-sm gradient-text-magenta font-semibold">
            🧠 AI DATA ENGINEER
          </div>
        </div>
        
        <NeonButton className="fade-in-up text-sm lg:text-base">
          Adquirir agora ❤️
        </NeonButton>
      </header>

      {/* Main Hero Section */}
      <main className="relative z-10 px-6 lg:px-8 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center min-h-[80vh]">
            
            {/* Left Content - 40% */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Badges */}
              <div className="flex flex-wrap gap-4">
                <Badge icon="🏆" text="Certificado de Conclusão" />
                <Badge icon="📅" text="1 Ano de acesso" />
              </div>

              {/* Main Headline */}
              <h1 className="hero-title fade-in-up fade-in-up-delay-2">
                <span className="gradient-text-magenta">Construa na prática um ecossistema completo de </span>
                <span className="gradient-text-ai">IA</span>
                <span className="text-white">, desenvolvendo agentes autônomos que processam dados complexos e executam ações comerciais inteligentes</span>
              </h1>

              {/* Description Paragraphs */}
              <div className="space-y-6 fade-in-up fade-in-up-delay-3">
                <p className="hero-subtitle text-gray-300">
                  Com técnicas de <span className="highlight-magenta">Prompt Engineering</span> avançado, você será capaz de criar 
                  agentes que raciocinam, decidem e agem com autonomia, combinado 
                  com <span className="highlight-magenta">RAG multimodal</span> que transforma documentos não estruturados em 
                  conhecimento acionável.
                </p>
                
                <p className="hero-subtitle text-gray-300">
                  <span className="highlight-magenta">O sistema criado serve como portfólio piece</span> demonstrável e base para 
                  implementação de soluções similares em contextos empresariais reais.
                </p>
              </div>

              {/* Primary CTA */}
              <div className="fade-in-up fade-in-up-delay-4">
                <NeonButton className="text-lg font-bold py-5 px-10 w-full lg:w-auto">
                  Quero meu acesso agora ❤️
                </NeonButton>
              </div>
            </div>

            {/* Right Hero Image - 60% */}
            <div className="lg:col-span-3 flex justify-center lg:justify-end">
              <div className="relative fade-in-up fade-in-up-delay-2">
                <img 
                  src={heroImage}
                  alt="Futuristic AI Data Engineer"
                  className="hero-image rounded-2xl max-w-full h-auto lg:max-w-lg xl:max-w-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Section Indicator */}
      <div className="relative z-10 text-center pb-8">
        <div className="fade-in-up fade-in-up-delay-4">
          <p className="text-gray-400 text-sm uppercase tracking-wider font-medium">
            SAIBA MAIS
          </p>
          <div className="mt-2 animate-bounce">
            <svg className="w-6 h-6 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
