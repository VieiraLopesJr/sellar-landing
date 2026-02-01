import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Zap, Target, Clock, TrendingUp, CheckCircle, Sparkles } from 'lucide-react';

const SellarLanding = () => {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    email: '',
    empresa: '',
    temAutomacao: '',
    budget: '',
    urgencia: '',
    descricao: ''
  });
  
  const [currentBenefit, setCurrentBenefit] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const formRef = useRef(null);

  const benefits = [
    {
      icon: <Target className="w-12 h-12" />,
      title: "Qualificação Automática",
      description: "IA interpreta e classifica cada lead com base em critérios inteligentes"
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: "Velocidade no Primeiro Contato",
      description: "Leads organizados e priorizados em segundos, não em horas"
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Foco em Conversão",
      description: "Time comercial dedica 100% do tempo em oportunidades reais"
    },
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: "Padronização Garantida",
      description: "Mesmo processo de qualificação, mesmo com alto volume de leads"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBenefit((prev) => (prev + 1) % benefits.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('https://oibnnykrkqjgndzzjdya.supabase.co/rest/v1/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9pYm5ueWtya3FqZ25kenpqZHlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk5NzUyNDAsImV4cCI6MjA4NTU1MTI0MH0.07WDu3wrHgA1NcIAZ6W2Gs5k01qtahf3SCf5Fc37ss0',
          'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9pYm5ueWtya3FqZ25kenpqZHlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk5NzUyNDAsImV4cCI6MjA4NTU1MTI0MH0.07WDu3wrHgA1NcIAZ6W2Gs5k01qtahf3SCf5Fc37ss0'
        },
        body: JSON.stringify({
          nome: formData.nome,
          whatsapp: formData.whatsapp,
          email: formData.email,
          empresa: formData.empresa,
          tem_automacao: formData.temAutomacao,
          budget: formData.budget,
          urgencia: formData.urgencia,
          descricao: formData.descricao,
          created_at: new Date().toISOString()
        })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          nome: '',
          whatsapp: '',
          email: '',
          empresa: '',
          temAutomacao: '',
          budget: '',
          urgencia: '',
          descricao: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Erro ao enviar:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <div className="max-w-6xl mx-auto text-center space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-semibold text-cyan-300 tracking-wide">AUTOMAÇÃO INTELIGENTE</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Sellar
            </span>
          </h1>
          
          <p className="text-2xl md:text-3xl font-light text-slate-300 max-w-3xl mx-auto">
            Automações inteligentes para <span className="text-cyan-400 font-semibold">vender mais</span>
          </p>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Fluxos de automação com IA para qualificar, organizar e tratar leads automaticamente. 
            <span className="text-white font-medium"> Velocidade no primeiro contato, padronização no atendimento</span> e foco total em oportunidades reais.
          </p>

          <button 
            onClick={scrollToForm}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold text-lg shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Automatizar Minha Operação</span>
            <Zap className="w-5 h-5 relative z-10 group-hover:rotate-12 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-8 h-8 text-cyan-400/50" />
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Como Funciona na Prática
          </h2>
          <p className="text-center text-slate-400 text-lg mb-16 max-w-3xl mx-auto">
            A IA atua nos bastidores, avaliando respostas de forma inteligente e estruturada
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { step: "01", title: "Captação", desc: "Lead preenche formulário na landing page" },
              { step: "02", title: "Interpretação IA", desc: "IA analisa respostas, inclusive campos abertos" },
              { step: "03", title: "Classificação", desc: "Lead é classificado com base em critérios definidos" },
              { step: "04", title: "Identificação", desc: "Qualificados, desqualificados ou incompletos" },
              { step: "05", title: "Priorização", desc: "Aplicação de regras, score e tags automáticas" },
              { step: "06", title: "Entrega", desc: "Lead tratado enviado para CRM, planilha ou funil" }
            ].map((item, idx) => (
              <div 
                key={idx}
                className="group relative p-6 bg-slate-900/50 border border-slate-800 rounded-xl backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="text-cyan-500 font-black text-5xl mb-4 opacity-20 group-hover:opacity-100 transition-opacity">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-slate-400">{item.desc}</p>
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Carousel */}
      <div className="relative py-20 px-6 bg-slate-950/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Benefícios Diretos
          </h2>
          
          <div className="relative h-80 flex items-center justify-center">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 flex flex-col items-center justify-center text-center px-6 transition-all duration-700 ${
                  idx === currentBenefit 
                    ? 'opacity-100 scale-100' 
                    : 'opacity-0 scale-90 pointer-events-none'
                }`}
              >
                <div className="text-cyan-400 mb-6 animate-pulse">
                  {benefit.icon}
                </div>
                <h3 className="text-3xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-xl text-slate-300 max-w-2xl">{benefit.description}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {benefits.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentBenefit(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  idx === currentBenefit 
                    ? 'bg-cyan-500 w-8' 
                    : 'bg-slate-700 hover:bg-slate-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Key Benefits Grid */}
      <div className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Eliminação da triagem manual de leads",
              "Padronização da qualificação, mesmo com alto volume",
              "Redução do tempo entre captação e ação comercial",
              "Mais foco do time em conversão, menos em análise",
              "Funil mais limpo, previsível e eficiente",
              "Nenhum lead fica parado ou mal classificado"
            ].map((item, idx) => (
              <div 
                key={idx}
                className="flex items-start gap-4 p-5 bg-gradient-to-r from-slate-900/50 to-slate-800/30 border border-slate-700 rounded-lg hover:border-cyan-500/50 transition-all duration-300"
              >
                <CheckCircle className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                <span className="text-lg text-slate-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ideal For Section */}
      <div className="relative py-20 px-6 bg-gradient-to-b from-slate-950/50 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Para Quem é Ideal
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 text-left">
            {[
              "Empresas que captam leads via landing pages",
              "Operações B2B ou B2C com grande volume de inbound",
              "Times comerciais com gargalo na triagem",
              "Negócios que precisam escalar marketing sem inflar vendas"
            ].map((item, idx) => (
              <div 
                key={idx}
                className="flex items-center gap-4 p-6 bg-slate-900/60 border border-slate-800 rounded-xl backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0" />
                <span className="text-lg text-slate-200">{item}</span>
              </div>
            ))}
          </div>

          <p className="text-xl text-slate-300 mt-12 leading-relaxed">
            Com a Sellar, a qualificação deixa de ser um <span className="text-cyan-400 font-semibold">gargalo operacional</span> e passa a ser um processo <span className="text-cyan-400 font-semibold">automático, inteligente e confiável</span>.
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div ref={formRef} className="relative py-20 px-6 bg-slate-950">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full backdrop-blur-sm mb-6">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-semibold text-cyan-300 tracking-wide">VAGAS LIMITADAS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Automatize Agora
            </h2>
            <p className="text-xl text-slate-400">
              Preencha o formulário e descubra como a IA pode transformar sua operação comercial
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 bg-slate-900/50 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Nome Completo *</label>
                <input
                  type="text"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">WhatsApp *</label>
                <input
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                  placeholder="(00) 00000-0000"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Nome da Empresa *</label>
                <input
                  type="text"
                  name="empresa"
                  value={formData.empresa}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                  placeholder="Sua empresa"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Já tem alguma automação em vendas? *</label>
              <select
                name="temAutomacao"
                value={formData.temAutomacao}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
              >
                <option value="">Selecione uma opção</option>
                <option value="Sim">Sim</option>
                <option value="Não">Não</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Qual budget disponível? *</label>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
              >
                <option value="">Selecione uma opção</option>
                <option value="Até R$ 500,00">Até R$ 500,00</option>
                <option value="Até R$ 1.500,00">Até R$ 1.500,00</option>
                <option value="Acima de R$ 1.500,00">Acima de R$ 1.500,00</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Urgência do projeto *</label>
              <select
                name="urgencia"
                value={formData.urgencia}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
              >
                <option value="">Selecione uma opção</option>
                <option value="Início Imediato">Início Imediato</option>
                <option value="Início em 30 dias">Início em 30 dias</option>
                <option value="Somente pesquisando valores">Somente pesquisando valores</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Descreva um pouco sobre como deseja sua automação *</label>
              <textarea
                name="descricao"
                value={formData.descricao}
                onChange={handleChange}
                required
                rows="4"
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all resize-none"
                placeholder="Descreva suas necessidades, volume de leads, principais desafios..."
              />
            </div>

            {submitStatus === 'success' && (
              <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-center">
                ✓ Formulário enviado com sucesso! Entraremos em contato em breve.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-center">
                ✗ Erro ao enviar. Por favor, tente novamente.
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold text-lg shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isSubmitting ? 'Enviando...' : 'Quero Automatizar Minha Operação'}
                {!isSubmitting && <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform" />}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="relative py-12 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-500">
            © 2025 Sellar - Automações Inteligentes para Vender Mais
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default SellarLanding;
