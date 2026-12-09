import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldCheck,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  Gift,
  Eye,
  X,
} from "lucide-react";

import mockup1 from "../assets/images/sublimacao_mockup_1_1796785411050.jpg";
import mockup2 from "../assets/images/sublimacao_mockup_2_1796785411179.jpg";
import mockup3 from "../assets/images/sublimacao_mockup_3_1796785410828.jpg";
import mockup4 from "../assets/images/sublimacao_mockup_4_1796785411438.jpg";
import mockup5 from "../assets/images/sublimacao_mockup_5_1796785411603.jpg";
import mockup6 from "../assets/images/sublimacao_mockup_6_1796785412722.jpg";
import mockup7 from "../assets/images/sublimacao_mockup_7_1796785412352.jpg";
import mockup8 from "../assets/images/sublimacao_mockup_8_1796785413799.jpg";
import mockup9 from "../assets/images/sublimacao_mockup_9_1796785412928.jpg";
import mockup10 from "../assets/images/sublimacao_mockup_10_1796785413500.jpg";

interface GalleryItem {
  src: string;
  alt: string;
}

const demonstrationMockups: GalleryItem[] = [
  {
    src: mockup1,
    alt: "Caneca sublimada Natal Tradicional com Papai Noel e trenó",
  },
  {
    src: mockup2,
    alt: "Caneca sublimada Natal Tradicional com árvore de Natal e presentes",
  },
  {
    src: mockup3,
    alt: "Caneca sublimada Natal Cristão com presépio em aquarela dourada",
  },
  {
    src: mockup4,
    alt: "Caneca sublimada Natal Cristão com pomba dourada e mensagem de fé",
  },
  {
    src: mockup5,
    alt: "Caneca sublimada Natal Elegante minimalista com guirlanda dourada",
  },
  {
    src: mockup6,
    alt: "Caneca sublimada Natal Elegante com bolas natalinas sofisticadas",
  },
  {
    src: mockup7,
    alt: "Caneca sublimada Natal Divertido com biscoito de gengibre e boneco de neve",
  },
  {
    src: mockup8,
    alt: "Caneca sublimada Natal Divertido com rena de óculos escuros",
  },
  {
    src: mockup9,
    alt: "Caneca sublimada Natal em Família com ursinhos natalinos e xadrez",
  },
  {
    src: mockup10,
    alt: "Caneca sublimada Natal Corporativo elegante Boas Festas",
  },
];

const highlights = [
  {
    icon: "🎅",
    title: "Natal Tradicional:",
    desc: "estampas com Papai Noel, renas, árvores de Natal e presentes.",
  },
  {
    icon: "🙏",
    title: "Natal Cristão:",
    desc: "artes com mensagens de fé e elementos que celebram o nascimento de Jesus.",
  },
  {
    icon: "✨",
    title: "Natal Elegante:",
    desc: "estampas sofisticadas, delicadas e minimalistas.",
  },
  {
    icon: "🦌",
    title: "Natal Divertido:",
    desc: "modelos criativos com personagens e frases divertidas.",
  },
  {
    icon: "❤️",
    title: "Natal em Família:",
    desc: "artes especiais para presentear familiares e pessoas queridas.",
  },
  {
    icon: "🎁",
    title: "Natal Corporativo:",
    desc: "estampas para presentes empresariais, clientes e colaboradores.",
  },
];

const modules = [
  {
    badge: "MÓDULO 01",
    title: "Artes de Natal Tradicional",
    desc: "Estampas com Papai Noel, renas, bonecos de neve, árvores e outros elementos clássicos do Natal.",
  },
  {
    badge: "MÓDULO 02",
    title: "Artes de Natal Cristão",
    desc: "Modelos com mensagens de fé, esperança e elementos que celebram o nascimento de Jesus.",
  },
  {
    badge: "MÓDULO 03",
    title: "Artes de Natal Elegante",
    desc: "Estampas sofisticadas, delicadas e minimalistas para produzir canecas especiais.",
  },
  {
    badge: "MÓDULO 04",
    title: "Artes de Natal Divertido",
    desc: "Modelos criativos com personagens natalinos e frases divertidas para diferentes públicos.",
  },
  {
    badge: "MÓDULO 05",
    title: "Artes de Natal em Família",
    desc: "Estampas especiais para presentear mães, pais, avós, amigos e pessoas queridas.",
  },
  {
    badge: "MÓDULO 06",
    title: "Artes para Presentes Corporativos",
    desc: "Modelos natalinos para personalizar presentes de empresas, clientes, colaboradores e confraternizações.",
  },
];

const bonuses = [
  {
    badge: "BÔNUS 01",
    title: "Mockups Profissionais de Canecas",
    desc: "Apresente suas estampas aos clientes sem precisar produzir fisicamente cada modelo antes da venda.",
    cover: "https://i.ibb.co/p6h6jDPj/Bonus-04.png",
    alt: "Capa do Bônus 01 - Mockups Profissionais de Canecas",
  },
  {
    badge: "BÔNUS 02",
    title: "Catálogo Editável no Canva",
    desc: "Organize suas canecas, adicione seus preços e apresente seus produtos de maneira profissional.",
    cover: "https://i.ibb.co/mrpGSJ6w/Bonus-02.png",
    alt: "Capa do Bônus 02 - Catálogo Editável no Canva",
  },
  {
    badge: "BÔNUS 03",
    title: "Artes Especiais de Réveillon",
    desc: "Continue oferecendo produtos personalizados mesmo depois do Natal, aproveitando as comemorações de Ano-Novo.",
    cover: "https://i.ibb.co/QFrTwynK/Bonus-03.png",
    alt: "Capa do Bônus 03 - Artes Especiais de Réveillon",
  },
  {
    badge: "BÔNUS 04",
    title: "Embalagens Natalinas para Canecas",
    desc: "Moldes para imprimir, recortar e montar embalagens especiais, deixando seus presentes ainda mais atrativos.",
    cover: "https://i.ibb.co/XxSMc7J3/Bonus-01.png",
    alt: "Capa do Bônus 04 - Embalagens Natalinas para Canecas",
  },
];

const steps = [
  {
    num: "1.",
    action: "Escolha",
    desc: "a arte natalina desejada.",
  },
  {
    num: "2.",
    action: "Imprima",
    desc: "o arquivo no tamanho adequado para sua caneca, utilizando os materiais próprios para sublimação.",
  },
  {
    num: "3.",
    action: "Sublime",
    desc: "a estampa utilizando sua prensa térmica.",
  },
  {
    num: "4.",
    action: "Personalize e venda",
    desc: "suas canecas natalinas.",
  },
];

export default function DownsellPage() {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  // Back-redirect behavior: Push state to retain visitor on exit intent
  useEffect(() => {
    window.history.pushState({ page: "special-offer" }, "", window.location.href);

    const handlePopState = () => {
      window.history.pushState({ page: "special-offer" }, "", window.location.href);
      const alertElem = document.getElementById("top-alert");
      if (alertElem) {
        alertElem.scrollIntoView({ behavior: "smooth" });
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const checkoutUrl = "https://pay.wiapy.com/ikcAphyUvVMh";

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col font-sans selection:bg-red-600 selection:text-white">
      {/* --- TOP ALERT BANNER --- */}
      <div
        id="top-alert"
        className="bg-red-700 text-white py-3 px-4 text-center font-black text-xs md:text-sm uppercase tracking-wider sticky top-0 z-50 shadow-xl flex items-center justify-center gap-2 border-b border-red-800"
      >
        <AlertTriangle className="w-4 h-4 animate-bounce shrink-0 text-amber-300" />
        <span>🛑 ATENÇÃO! Não saia desta página ainda...</span>
        <AlertTriangle className="w-4 h-4 animate-bounce shrink-0 text-amber-300" />
      </div>

      <main className="flex-grow container max-w-3xl mx-auto px-4 py-8 md:py-12 flex flex-col items-center justify-center text-center space-y-12">
        {/* --- HERO / HEADERS --- */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-5 max-w-2xl"
        >
          {/* Badge */}
          <div className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-400 text-neutral-950 font-black text-xs md:text-sm px-5 py-2 rounded-full inline-flex items-center gap-2 uppercase tracking-wider shadow-lg shadow-amber-500/20 border border-yellow-200">
            <Sparkles className="w-4 h-4 fill-current text-red-700" />
            🎄 UMA CONDIÇÃO ESPECIAL PARA VOCÊ!
          </div>

          {/* Main Title */}
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight uppercase text-neutral-50 drop-shadow-md">
            ESPERE! Leve a Coleção Completa de{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-300 to-emerald-400">
              Artes para Sublimação de Natal
            </span>{" "}
            por um Preço Especial!
          </h1>

          {/* Intro Paragraphs */}
          <div className="space-y-3.5 text-neutral-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            <p className="font-bold text-neutral-100">
              Prepare suas vendas de Natal com centenas de artes prontas para personalizar suas canecas!
            </p>
            <p>
              Com o{" "}
              <strong className="text-amber-300 underline decoration-red-500 decoration-2 underline-offset-4">
                Kit Sublimação Natal 2026
              </strong>
              , você encontra mais de 300 artes natalinas com diferentes estilos de estampas para renovar seu catálogo, atender suas encomendas e aproveitar as vendas de fim de ano, sem precisar criar as artes do zero.
            </p>
            <p className="font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 rounded-xl px-4 py-3 text-sm md:text-base">
              E antes de você sair, temos uma oferta especial para o Plano Completo!
            </p>
          </div>
        </motion.div>

        {/* --- PRICING CARD --- */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="w-full max-w-md bg-gradient-to-b from-neutral-900 via-neutral-900 to-red-950/30 rounded-2xl border-2 border-amber-400/50 p-6 md:p-8 space-y-5 shadow-2xl shadow-red-950/40 relative overflow-hidden"
        >
          {/* Discount Ribbon */}
          <div className="bg-red-600 text-white font-black px-4 py-1 text-xs rounded-full inline-block uppercase tracking-widest shadow-md">
            76% DE DESCONTO
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-black text-amber-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
              🎁 OFERTA ESPECIAL DE SAÍDA
            </h2>

            <p className="text-neutral-400 text-lg font-semibold">
              De <span className="line-through decoration-red-500 decoration-2">R$ 29,90</span>
            </p>

            <div className="flex flex-col items-center justify-center">
              <span className="text-neutral-300 text-sm font-bold uppercase tracking-wider">
                Por apenas
              </span>
              <span className="text-5xl md:text-6xl font-black text-emerald-400 tracking-tighter">
                R$ 7,30
              </span>
            </div>

            <p className="text-xs font-bold text-neutral-300 tracking-wide pt-1">
              Pagamento único • Produto digital • Entrega por e-mail
            </p>
          </div>

          {/* Checkout Button */}
          <div className="pt-2">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(16, 185, 129, 0.45)",
                  "0 0 0 12px rgba(16, 185, 129, 0)",
                ],
              }}
              transition={{
                boxShadow: {
                  repeat: Infinity,
                  duration: 1.6,
                },
              }}
              href="https://pay.wiapy.com/HMAOdjp2-Ub"
              target="_blank"
              rel="noreferrer"
              className="w-full h-14 bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 hover:from-emerald-400 hover:to-green-500 text-neutral-950 font-black text-base md:text-lg rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-emerald-950/60 transition-all uppercase cursor-pointer tracking-wider"
            >
              <span>QUERO APROVEITAR O DESCONTO!</span>
              <ArrowRight className="w-5 h-5 stroke-[2.5] shrink-0" />
            </motion.a>
          </div>
        </motion.div>

        {/* --- SECTION: CARROSSEL DOS 10 MOCKUPS & ESTILOS --- */}
        <section className="w-full space-y-6 pt-8 border-t border-neutral-900">
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-neutral-100">
              🎁 Veja o que você poderá produzir neste Natal!
            </h2>
            <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto">
              Artes natalinas prontas para sublimar, com diferentes opções de estampas para personalizar suas canecas e surpreender seus clientes.
            </p>
          </div>

          {/* Carousel with 10 product demonstration mockups */}
          <div className="relative w-full overflow-hidden py-3 bg-neutral-950/60 rounded-2xl border border-neutral-900">
            <div className="absolute left-0 top-0 bottom-0 w-10 md:w-20 bg-gradient-to-r from-neutral-950 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-10 md:w-20 bg-gradient-to-l from-neutral-950 to-transparent z-10 pointer-events-none" />

            <motion.div
              className="flex gap-4 w-max cursor-grab active:cursor-grabbing px-2"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                ease: "linear",
                duration: 40,
                repeat: Infinity,
              }}
            >
              {[...demonstrationMockups, ...demonstrationMockups].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedImage(item)}
                  className="w-64 sm:w-72 md:w-80 aspect-[4/3] shrink-0 overflow-hidden rounded-xl bg-neutral-900 border border-neutral-800/80 shadow-2xl relative group cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-neutral-950/80 p-1.5 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="w-4 h-4 text-amber-300" />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Highlights List */}
          <div className="w-full max-w-2xl mx-auto bg-neutral-900/70 rounded-2xl border border-neutral-800 p-5 md:p-6 text-left space-y-4">
            <ul className="space-y-3.5">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-neutral-200 leading-relaxed">
                  <span className="text-lg shrink-0 leading-none mt-0.5">{item.icon}</span>
                  <span>
                    <strong className="text-white">{item.title}</strong> {item.desc}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-neutral-800 text-center">
              <p className="text-sm md:text-base font-black text-amber-300">
                Escolha a arte, imprima e sublime!
              </p>
            </div>
          </div>
        </section>

        {/* --- SECTION: O QUE VOCÊ VAI RECEBER (6 MÓDULOS + 4 BÔNUS) --- */}
        <section className="w-full max-w-2xl space-y-6 pt-8 border-t border-neutral-900">
          <div className="space-y-2 text-center">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-neutral-100">
              📦 O que você vai receber nesta oferta?
            </h2>
            <p className="text-sm md:text-base text-neutral-300">
              A coleção completa do <strong className="text-white">Kit Sublimação Natal 2026</strong>, com mais de 300 artes organizadas em{" "}
              <strong className="text-amber-300">6 módulos + 4 bônus especiais</strong>.
            </p>
          </div>

          {/* 6 Modules */}
          <div className="grid grid-cols-1 gap-3 text-left">
            {modules.map((mod, idx) => (
              <div
                key={idx}
                className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center gap-3 shadow-lg"
              >
                <span className="bg-red-600/20 text-red-400 border border-red-500/30 text-[11px] font-black uppercase px-3 py-1 rounded-lg w-fit shrink-0 tracking-wider">
                  {mod.badge}
                </span>
                <div className="space-y-0.5">
                  <h3 className="text-sm md:text-base font-black text-white">
                    {mod.title}
                  </h3>
                  <p className="text-xs md:text-sm text-neutral-400">
                    {mod.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 4 Bonuses */}
          <div className="pt-6 space-y-5">
            <h2 className="text-xl md:text-2xl font-black text-amber-300 uppercase tracking-wide flex items-center justify-center gap-2">
              <Gift className="w-6 h-6 text-amber-300 shrink-0" />
              🎁 E você também recebe 4 bônus!
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {bonuses.map((bonus, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-b from-neutral-900 to-amber-950/20 border border-amber-500/40 rounded-2xl overflow-hidden flex flex-col shadow-xl"
                >
                  <div
                    onClick={() => setSelectedImage({ src: bonus.cover, alt: bonus.alt })}
                    className="w-full bg-neutral-950 overflow-hidden relative group cursor-pointer flex items-center justify-center"
                  >
                    <img
                      src={bonus.cover}
                      alt={bonus.alt}
                      className="w-full h-auto object-contain block group-hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-amber-400 text-neutral-950 text-[11px] font-black uppercase px-3 py-1 rounded-lg shadow tracking-wider">
                      {bonus.badge}
                    </span>
                    <div className="absolute top-2.5 right-2.5 bg-neutral-950/80 p-1.5 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="w-4 h-4 text-amber-300" />
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5 flex-grow">
                    <h3 className="text-sm md:text-base font-black text-amber-200">
                      {bonus.title}
                    </h3>
                    <p className="text-xs md:text-sm text-neutral-300 leading-relaxed">
                      {bonus.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- SECTION: VEJA COMO É SIMPLES --- */}
        <section className="w-full max-w-2xl space-y-6 pt-8 border-t border-neutral-900">
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-neutral-100">
            🖨️ Veja como é simples!
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="bg-neutral-900/80 border border-neutral-800 rounded-xl p-4 flex items-start gap-3"
              >
                <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-black text-sm w-8 h-8 rounded-lg flex items-center justify-center shrink-0">
                  {step.num}
                </span>
                <p className="text-sm text-neutral-200 leading-snug pt-0.5">
                  <strong className="text-white">{step.action}</strong> {step.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs md:text-sm text-neutral-400 bg-neutral-900/60 border border-neutral-800/80 rounded-xl p-4">
            Você não precisa desenvolver as artes do zero. As estampas já vêm preparadas para facilitar sua produção e economizar seu tempo.
          </p>
        </section>

        {/* --- SECTION: GARANTIA --- */}
        <section className="w-full max-w-xl space-y-8 pt-8 border-t border-neutral-900">
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-6 space-y-2.5 text-center">
            <div className="mx-auto bg-emerald-500/15 text-emerald-400 w-12 h-12 rounded-full flex items-center justify-center border border-emerald-500/30 mb-2">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-xl md:text-2xl font-black text-white">
              🔒 Sua compra conta com 7 dias de garantia!
            </h2>
            <p className="text-xs md:text-sm text-neutral-300 leading-relaxed max-w-md mx-auto">
              Você tem 7 dias de garantia para solicitar o reembolso, conforme as condições informadas na compra.
            </p>
          </div>
        </section>
      </main>

      {/* --- MODAL FOR ENLARGING MOCKUPS & COVERS --- */}
      <AnimatePresence>
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-900 border border-neutral-700 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between p-3.5 px-4 border-b border-neutral-800">
                <span className="text-xs font-bold text-neutral-300">
                  Prévia do Kit Sublimação Natal 2026
                </span>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-3 bg-neutral-950 flex items-center justify-center max-h-[82vh] overflow-y-auto">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-h-[78vh] w-auto object-contain rounded-lg shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-4 bg-neutral-900 flex items-center justify-between gap-4">
                <span className="text-xs text-neutral-400">
                  ☕ Artes prontas para sublimação de canecas natalinas.
                </span>
                <a
                  href={checkoutUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-xs uppercase rounded-lg transition-colors shrink-0"
                >
                  Garantir Coleção
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- FOOTER --- */}
      <footer className="bg-neutral-950 border-t border-neutral-900 py-8 text-center text-xs text-neutral-500 space-y-2 mt-auto px-4">
        <p className="font-bold text-neutral-400">
          &copy; 2026 Kit Sublimação Natal. Todos os direitos reservados.
        </p>
        <p className="text-xs text-neutral-500">
          Material 100% digital de artes natalinas para sublimação de canecas. Não há envio de produtos físicos.
        </p>
        <div className="flex justify-center gap-3 text-neutral-500 text-xs pt-1">
          <a href="#" className="hover:underline">Termos de Uso</a>
          <span>•</span>
          <a href="#" className="hover:underline">Política de Privacidade</a>
          <span>•</span>
          <a href="#" className="hover:underline">Suporte</a>
        </div>
      </footer>
    </div>
  );
}
