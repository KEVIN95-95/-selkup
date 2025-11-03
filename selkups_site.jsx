import { motion, AnimatePresence } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { Wallet, X } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function SelkupsLanding() {
  const [loading, setLoading] = useState(true)
  const [selectedNFT, setSelectedNFT] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
        <motion.img
          src="/images/selkups-logo.png"
          alt="Selkups Logo"
          className="w-24 h-24 mb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        />
        <motion.h1
          className="text-2xl font-bold tracking-widest text-emerald-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          SELKUPS
        </motion.h1>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[url('/images/selkups-bg.jpg')] bg-cover bg-center text-white">
      <div className="bg-black/70 min-h-screen">
        {/* Header */}
        <header className="flex justify-between items-center p-6 max-w-6xl mx-auto">
          <div className="flex items-center space-x-3">
            <img src="/images/selkups-logo.png" alt="Selkups Logo" className="w-10 h-10 rounded-full" />
            <h1 className="text-2xl font-bold tracking-widest">SELKUPS</h1>
          </div>
          <nav className="space-x-6 text-sm">
            <a href="#about" className="hover:text-emerald-400">О проекте</a>
            <a href="#token" className="hover:text-emerald-400">Токен SLK</a>
            <a href="#roadmap" className="hover:text-emerald-400">Дорожная карта</a>
            <a href="#nft" className="hover:text-emerald-400">NFT</a>
            <a href="#community" className="hover:text-emerald-400">Сообщество</a>
          </nav>
          <Button className="flex items-center bg-emerald-500 hover:bg-emerald-600">
            <Wallet className="w-4 h-4 mr-2" /> Подключить кошелёк
          </Button>
        </header>

        {/* Hero Section */}
        <section className="text-center py-32 px-4">
          <motion.h2
            className="text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 animate-pulse drop-shadow-[0_0_20px_rgba(16,185,129,0.7)]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Цифровая душа Селькупского края
          </motion.h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-10">
            Selkups (SLK) — это токен, объединяющий наследие, технологию и дух народа Селькупского края.
            Мы создаем цифровое пространство, где традиции встречаются с Web3.
          </p>
          <div className="space-x-4">
            <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">Купить SLK</Button>
            <Button variant="outline" className="border-emerald-400 text-emerald-300 hover:bg-emerald-500/10">
              Whitepaper
            </Button>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20 px-6 max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-6">О проекте</h3>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Проект SELKUPS — это мост между древними культурами и цифровым будущим. Мы создаём экосистему,
            в которой ценности, искусство и дух Селькупского народа оживают через технологии блокчейна.
          </p>
        </section>

        {/* Tokenomics */}
        <section id="token" className="bg-gray-900 py-20 px-6 text-center">
          <h3 className="text-3xl font-semibold mb-6">Токен SLK</h3>
          <p className="text-gray-300 max-w-3xl mx-auto mb-8">
            Символ единства, духовности и технологического возрождения. SLK — это цифровой актив, основанный на прозрачности и ценностях сообщества.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-8">
            <div className="p-6 bg-gray-800 rounded-2xl shadow-lg">
              <h4 className="text-xl font-bold mb-2">Общее предложение</h4>
              <p className="text-emerald-400 text-lg">100,000,000 SLK</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-2xl shadow-lg">
              <h4 className="text-xl font-bold mb-2">Сеть</h4>
              <p className="text-emerald-400 text-lg">TON</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-2xl shadow-lg">
              <h4 className="text-xl font-bold mb-2">Контракт</h4>
              <p className="text-emerald-400 text-sm">EQDV41F_5Vh66bkY_cQ3uzGkE_GkFXeifjayvi3qxtBE96ET</p>
            </div>
          </div>
          <div className="mt-10">
            <img src="/images/tokenomics-chart.png" alt="Tokenomics" className="mx-auto rounded-2xl shadow-lg max-w-md" />
          </div>
        </section>

        {/* NFT Gallery */}
        <section id="nft" className="py-20 px-6 max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-10">NFT Галерея</h3>
          <p className="text-gray-300 mb-8 max-w-3xl mx-auto">
            Коллекция уникальных цифровых артефактов, вдохновлённых культурой и природой Селькупского края. Каждый NFT — это отражение духовной энергии в цифровом мире.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((id) => (
              <motion.div
                key={id}
                className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-emerald-500/30 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedNFT(id)}
              >
                <img src={`/images/nft-${id}.jpg`} alt={`NFT ${id}`} className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="text-xl font-semibold text-emerald-400 mb-1">NFT #{id}</h4>
                  <p className="text-gray-400 text-sm">Selkups Spirit Token</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedNFT && (
            <motion.div
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative bg-gray-900 rounded-2xl p-6 max-w-lg w-full text-center"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
              >
                <button onClick={() => setSelectedNFT(null)} className="absolute top-3 right-3 text-gray-400 hover:text-white">
                  <X size={24} />
                </button>
                <img
                  src={`/images/nft-${selectedNFT}.jpg`}
                  alt={`NFT ${selectedNFT}`}
                  className="rounded-xl mb-4 w-full h-auto"
                />
                <h4 className="text-2xl font-bold text-emerald-400 mb-2">NFT #{selectedNFT}</h4>
                <p className="text-gray-300">Один из цифровых духовных артефактов Селькупского края, уникальный и наполненный символизмом.</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Community */}
        <section id="community" className="bg-gray-900 py-20 px-6 text-center">
          <h3 className="text-3xl font-semibold mb-6">Присоединяйся к сообществу</h3>
          <p className="text-gray-300 mb-8">Следи за новостями и участвуй в развитии цифровой души Селькупского края.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://t.me/selkups" className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-full">Telegram</a>
            <a href="https://twitter.com/selkups" className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-full">Twitter</a>
            <a href="https://selkups.io" className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-full">Website</a>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-sm text-gray-500 border-t border-gray-800">
          © {new Date().getFullYear()} SELKUPS — цифровая душа Селькупского края. Все права защищены.
        </footer>
      </div>
    </div>
  )
}
