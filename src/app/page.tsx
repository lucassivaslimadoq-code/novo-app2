'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/custom/navbar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  Heart, 
  TrendingDown, 
  Target, 
  Sparkles, 
  Check,
  Crown,
  Star,
  Zap,
  BookOpen,
  Video,
  Apple
} from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { isSupabaseConfigured } from '@/lib/supabase';
import Link from 'next/link';

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showSupabaseBanner, setShowSupabaseBanner] = useState(false);

  useEffect(() => {
    // Verifica se Supabase está configurado
    setShowSupabaseBanner(!isSupabaseConfigured());
    
    // Carrega usuário
    getCurrentUser().then((u) => {
      setUser(u);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, []);

  // Dados mockados para demonstração
  const weightCurrent = 85;
  const weightGoal = 70;
  const weightProgress = ((weightCurrent - weightGoal) / (100 - weightGoal)) * 100;

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Banner de configuração do Supabase */}
      {showSupabaseBanner && (
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white py-3 px-4 text-center">
          <p className="text-sm sm:text-base">
            ⚠️ <strong>Modo demonstração:</strong> Configure o Supabase para habilitar autenticação real. 
            <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="underline ml-2 font-semibold">
              Criar conta gratuita
            </a>
          </p>
        </div>
      )}
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6 mb-12">
            {user && (
              <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                Olá, {user.user_metadata?.name || 'Bem-vindo(a)'}!
              </div>
            )}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Sua jornada de{' '}
              <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                bem-estar
              </span>
              <br />
              começa aqui
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Acompanhamento nutricional especializado para quem passou por cirurgia bariátrica
            </p>
            {!user && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/cadastro">
                  <Button size="lg" className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-lg px-8">
                    Começar Agora
                  </Button>
                </Link>
                <Link href="/#planos">
                  <Button size="lg" variant="outline" className="text-lg px-8 border-teal-300 hover:bg-teal-50">
                    Ver Planos
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Progress Card (apenas para usuários logados) */}
          {user && (
            <Card className="max-w-4xl mx-auto p-6 sm:p-8 bg-white/80 backdrop-blur-sm border-teal-100 shadow-xl">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Seu Progresso</h2>
                  <div className="flex items-center gap-2 text-teal-600">
                    <TrendingDown className="w-5 h-5" />
                    <span className="font-semibold">-15kg</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-4 rounded-xl">
                    <div className="flex items-center gap-2 text-teal-700 mb-2">
                      <Heart className="w-5 h-5" />
                      <span className="text-sm font-medium">Peso Atual</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{weightCurrent}kg</p>
                  </div>

                  <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-4 rounded-xl">
                    <div className="flex items-center gap-2 text-cyan-700 mb-2">
                      <Target className="w-5 h-5" />
                      <span className="text-sm font-medium">Meta</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{weightGoal}kg</p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl">
                    <div className="flex items-center gap-2 text-purple-700 mb-2">
                      <Sparkles className="w-5 h-5" />
                      <span className="text-sm font-medium">Faltam</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{weightCurrent - weightGoal}kg</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Progresso até a meta</span>
                    <span className="font-semibold">{Math.round(100 - weightProgress)}%</span>
                  </div>
                  <Progress value={100 - weightProgress} className="h-3" />
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button className="flex-1 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600">
                    Registrar Peso
                  </Button>
                  <Button variant="outline" className="flex-1 border-teal-300 hover:bg-teal-50">
                    Ver Histórico
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </section>

      {/* Planos Section */}
      <section id="planos" className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Escolha seu plano ideal
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Planos pensados especialmente para sua jornada pós-bariátrica
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Plano Essencial */}
            <Card className="p-6 sm:p-8 hover:shadow-2xl transition-all duration-300 border-2 border-teal-100 hover:border-teal-300">
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm font-medium">
                    <Star className="w-4 h-4" />
                    Essencial
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-gray-900">R$ 29,90</span>
                    <span className="text-gray-600">/mês</span>
                  </div>
                  <p className="text-gray-600">Perfeito para começar sua jornada</p>
                </div>

                <ul className="space-y-3">
                  {[
                    'Acesso a receitas saudáveis',
                    'Dicas nutricionais básicas',
                    'Calculadora de nutrientes',
                    'Comunidade de apoio'
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600">
                  Assinar Agora
                </Button>
              </div>
            </Card>

            {/* Plano Avançado */}
            <Card className="p-6 sm:p-8 hover:shadow-2xl transition-all duration-300 border-2 border-cyan-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-br from-cyan-500 to-blue-500 text-white px-4 py-1 text-sm font-semibold">
                Mais Popular
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm font-medium">
                    <Zap className="w-4 h-4" />
                    Avançado
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-gray-900">R$ 59,90</span>
                    <span className="text-gray-600">/mês</span>
                  </div>
                  <p className="text-gray-600">Para quem quer resultados consistentes</p>
                </div>

                <ul className="space-y-3">
                  {[
                    'Tudo do plano Essencial',
                    'Plano alimentar personalizado',
                    'Acompanhamento semanal',
                    'Receitas exclusivas premium',
                    'Suporte prioritário'
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                  Assinar Agora
                </Button>
              </div>
            </Card>

            {/* Plano VIP */}
            <Card className="p-6 sm:p-8 hover:shadow-2xl transition-all duration-300 border-2 border-purple-200 hover:border-purple-400 bg-gradient-to-br from-purple-50/50 to-pink-50/50">
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    <Crown className="w-4 h-4" />
                    VIP
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-gray-900">R$ 99,90</span>
                    <span className="text-gray-600">/mês</span>
                  </div>
                  <p className="text-gray-600">Acompanhamento completo e exclusivo</p>
                </div>

                <ul className="space-y-3">
                  {[
                    'Tudo do plano Avançado',
                    'Nutricionista dedicado',
                    'Relatórios semanais detalhados',
                    'Consultas online mensais',
                    'Ajustes ilimitados no plano',
                    'Acesso antecipado a novidades'
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                  Assinar Agora
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Conteúdo Gratuito Section */}
      <section id="conteudo" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Conteúdo gratuito para você
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Aprenda mais sobre nutrição e cuidados pós-bariátricos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Artigos */}
            <Card className="p-6 hover:shadow-xl transition-all duration-300 group cursor-pointer">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-teal-100 to-cyan-100 p-4 rounded-xl w-fit group-hover:scale-110 transition-transform">
                  <BookOpen className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Artigos</h3>
                <p className="text-gray-600">
                  Guias completos sobre alimentação, suplementação e rotina pós-operatória
                </p>
                <Button variant="ghost" className="text-teal-600 hover:text-teal-700 p-0">
                  Ler artigos →
                </Button>
              </div>
            </Card>

            {/* Vídeos */}
            <Card className="p-6 hover:shadow-xl transition-all duration-300 group cursor-pointer">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-cyan-100 to-blue-100 p-4 rounded-xl w-fit group-hover:scale-110 transition-transform">
                  <Video className="w-8 h-8 text-cyan-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Vídeos</h3>
                <p className="text-gray-600">
                  Aulas práticas com nutricionistas e dicas de preparo de refeições saudáveis
                </p>
                <Button variant="ghost" className="text-cyan-600 hover:text-cyan-700 p-0">
                  Assistir vídeos →
                </Button>
              </div>
            </Card>

            {/* Receitas */}
            <Card className="p-6 hover:shadow-xl transition-all duration-300 group cursor-pointer">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-4 rounded-xl w-fit group-hover:scale-110 transition-transform">
                  <Apple className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Receitas</h3>
                <p className="text-gray-600">
                  Receitas leves, nutritivas e deliciosas adaptadas para pós-bariátrica
                </p>
                <Button variant="ghost" className="text-purple-600 hover:text-purple-700 p-0">
                  Ver receitas →
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-teal-500 to-cyan-500">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Pronto para transformar sua vida?
          </h2>
          <p className="text-xl text-teal-50">
            Junte-se a milhares de pessoas que já estão alcançando seus objetivos
          </p>
          {!user && (
            <Link href="/cadastro">
              <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100 text-lg px-8">
                Começar Gratuitamente
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-6 h-6 text-teal-400" />
            <span className="text-2xl font-bold text-white">NutriBari</span>
          </div>
          <p className="text-sm">
            © 2024 NutriBari. Todos os direitos reservados.
          </p>
          <p className="text-xs mt-2 text-gray-500">
            Plataforma de bem-estar pós-bariátrica
          </p>
        </div>
      </footer>
    </div>
  );
}
