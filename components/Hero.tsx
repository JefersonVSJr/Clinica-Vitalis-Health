import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Elementos Decorativos Visuais de fundo */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-blue-50 to-transparent"></div>
      <div className="absolute top-20 right-20 -z-10 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl animate-pulse"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 max-w-2xl">

            {/* Selo */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Atendimento humano, sem pressa
            </div>
            
            {/* Headline */}
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-[1.1]">
              Cuidar da sua saúde pode ser <span className="text-blue-600">mais simples</span>
            </h1>
            
            {/* Subheadline */}
            <p className="text-lg text-slate-600 leading-relaxed">
              Aqui na Vitalis, você encontra profissionais que escutam, explicam e cuidam.
              Atendimento completo para você e sua família, do jeito que deveria ser.
            </p>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl hover:shadow-blue-200 hover:-translate-y-1">
                Marcar consulta
              </button>

              <button className="bg-white border-2 border-slate-200 hover:border-blue-300 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Conhecer a clínica
              </button>
            </div>

            {/* Feedback */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img 
                    key={i} 
                    src={`https://picsum.photos/seed/doc${i}/100/100`} 
                    alt="Paciente" 
                    className="w-12 h-12 rounded-full border-4 border-white object-cover" 
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-yellow-400">
                  {[1, 2, 3, 4, 5].map(i => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-sm font-medium text-slate-600">
                  Avaliação média 5.0 baseada em pacientes reais
                </p>
              </div>
            </div>
          </div>
          
          {/* Imagem inclinada */}
          <div className="relative">
            <div className="bg-gradient-to-br w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl rotate-3 relative">
              <img 
                src="https://cdn.pixabay.com/photo/2020/08/10/21/06/medical-5478792_1280.jpg" 
                alt="Profissional da clínica" 
                className="w-full h-full object-cover mix-blend-overlay opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent"></div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -left-6 bottom-12 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Atendimento</p>
                <p className="font-bold text-slate-800">Disponível 24h</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
