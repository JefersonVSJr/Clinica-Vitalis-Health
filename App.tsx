
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Trust Logos */}
        <div className="py-12 bg-slate-50 border-y border-slate-100 overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <p className="text-center text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-8">Nossos Parceiros</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {['Parceiro1', 'Parceiro2', 'Parceiro3'].map(partner => (
                <div key={partner} className="text-2xl font-black text-slate-800 tracking-tighter italic">
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>

        <Services />
        
        <section id="about" className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="bg-blue-100 rounded-3xl p-8 md:p-12 relative z-10">
                  <img 
                    src="https://cdn.pixabay.com/photo/2017/08/05/14/59/chair-2584260_1280.jpg" 
                    alt="Clinic Interior" 
                    className="rounded-2xl shadow-2xl w-full object-cover aspect-video"
                  />
                </div>
                {/* Decorative Dot Grid */}
                <div className="absolute -top-10 -left-10 w-40 h-40 grid grid-cols-5 gap-4">
                  {[...Array(25)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-blue-200 rounded-full"></div>)}
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 z-20">
                  <p className="text-4xl font-bold text-blue-600 mb-1">15+</p>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wide">Anos de Experiência</p>
                </div>
              </div>

              <div className="space-y-8">
                <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm">Quem Somos</h2>
                <h3 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">Um Novo Conceito de <span className="text-blue-600">Saúde Integrada</span></h3>
                <p className="text-slate-500 text-lg leading-relaxed">
                  Fundada em XXXX, a Vitalis nasceu com a missão de transformar a experiência do paciente. Acreditamos que a saúde vai além da ausência de doenças; é um estado de completo bem-estar físico, mental e social.
                </p>
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { title: "Tecnologia", desc: "Equipamentos de última geração para diagnósticos precisos." },
                    { title: "Equipe", desc: "Corpo clínico formado nas melhores instituições do país." },
                    { title: "Conforto", desc: "Ambientes projetados para o seu relaxamento e bem-estar." },
                    { title: "Acesso", desc: "Facilidade de agendamento e resultados online." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex items-center gap-2 text-blue-600 font-bold">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                        {item.title}
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>                
              </div>
            </div>
          </div>
        </section>

        <section id="specialists" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-2xl space-y-4">
                <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm">Equipe Médica</h2>
                <h3 className="text-3xl md:text-5xl font-bold text-slate-900">Especialistas que Cuidam de Você</h3>
              </div>
              <button className="text-blue-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
                Ver todos os médicos
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  id: "h1",
                  name: "Dra. Helena Silva",
                  role: "Cardiologista",
                  image: "https://cdn.pixabay.com/photo/2017/03/14/03/20/woman-2141808_1280.jpg"
                },
                {
                  id: "m2",
                  name: "Dr. Marcos Oliveira",
                  role: "Ortopedista",
                  image: "https://cdn.pixabay.com/photo/2017/12/10/05/31/young-3009300_1280.jpg"
                },
                {
                  id: "b3",
                  name: "Dra. Beatriz Costa",
                  role: "Pediatra",
                  image: "https://cdn.pixabay.com/photo/2016/02/10/13/03/dentist-1191671_1280.jpg"
                }
              ].map(doc => (
                <div key={doc.id} className="group cursor-pointer">
                  <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6">
                    <img 
                      src={doc.image}
                      alt={doc.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                       <button className="w-full bg-white text-slate-900 py-4 rounded-2xl font-bold">Ver Perfil</button>
                    </div>
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900">{doc.name}</h4>
                  <p className="text-blue-600 font-medium">{doc.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-24 bg-blue-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden grid lg:grid-cols-2">
              <div className="p-10 md:p-16 space-y-10">
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Agende sua Consulta</h2>
                  <p className="text-slate-500">Preencha o formulário e nossa equipe entrará em contato em menos de 15 minutos.</p>
                </div>
                
                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Nome Completo</label>
                      <input type="text" className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="João Silva" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Telefone / WhatsApp</label>
                      <input type="tel" className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="(00) 0000-0000" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Especialidade Desejada</label>
                    <select className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none appearance-none">
                      <option>Selecione uma especialidade</option>
                      <option>Cardiologia</option>
                      <option>Ortopedia</option>
                      <option>Pediatria</option>
                      <option>Psicologia</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Mensagem ou Sintomas (Opcional)</label>
                    <textarea rows={4} className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none resize-none" placeholder="Conte-nos brevemente o motivo do seu contato..."></textarea>
                  </div>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-blue-500/20 transition-all active:scale-[0.98]">
                    Enviar Solicitação
                  </button>
                </form>
              </div>
              
              <div className="relative bg-slate-100 min-h-[400px]">
                <img 
                  src="https://cdn.pixabay.com/photo/2016/05/01/21/29/universitatsklinikum-ulm-1366020_1280.jpg" 
                  alt="Location Map" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-900/10 pointer-events-none"></div>
                <div className="absolute bottom-10 left-10 right-10 bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-white/50">
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Visite-nos</h4>
                  <p className="text-slate-600 mb-4">Estamos localizados no coração da sua cidade, com fácil acesso por transporte público e estacionamento no local.</p>
                  <div className="flex items-center gap-4 text-blue-600 font-bold text-sm uppercase tracking-widest">
                    <span>Ver no Google Maps</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
