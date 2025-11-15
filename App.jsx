import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-white">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center p-6 relative">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold tracking-tight mb-4"
        >
          aessspace
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl md:text-2xl text-zinc-400 mb-8"
        >
          by Матвей — FullStack разработчик
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-zinc-300 text-lg mb-12"
        >
          <p>Создаю digital-решения, которые экономят время и приносят прибыль</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="absolute bottom-8 animate-bounce"
        >
          <svg className="w-6 h-6 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center p-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            Кто я такой?
          </h2>
          
          <div className="space-y-6 text-lg md:text-xl text-zinc-300">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm border border-zinc-700"
            >
              <p className="text-2xl font-semibold mb-2">👤 Мне 14 лет</p>
              <p className="text-zinc-400">Превращаю идеи в рабочие решения</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="bg-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm border border-zinc-700"
            >
              <p className="text-2xl font-semibold mb-2">💻 FullStack разработчик</p>
              <p className="text-zinc-400">Работаю с полным стеком технологий</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center p-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            Что я делаю?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="bg-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm border border-zinc-700 hover:border-purple-500 transition-colors"
            >
              <div className="text-4xl mb-4">🌐</div>
              <h3 className="text-xl font-semibold mb-2">Сайты</h3>
              <p className="text-zinc-400">Создаю современные веб-приложения</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm border border-zinc-700 hover:border-purple-500 transition-colors"
            >
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-2">Telegram боты</h3>
              <p className="text-zinc-400">Разрабатываю умных ботов для автоматизации</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm border border-zinc-700 hover:border-purple-500 transition-colors"
            >
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-semibold mb-2">Мини-аппы</h3>
              <p className="text-zinc-400">Создаю мини-приложения для Telegram</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm border border-zinc-700 hover:border-purple-500 transition-colors"
            >
              <div className="text-4xl mb-4">📲</div>
              <h3 className="text-xl font-semibold mb-2">Мобильная разработка</h3>
              <p className="text-zinc-400">Разрабатываю мобильные приложения</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* How I Help Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center p-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-400">
            Как я помогаю?
          </h2>
          
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="bg-gradient-to-r from-zinc-800/50 to-zinc-700/50 rounded-2xl p-8 backdrop-blur-sm border border-zinc-700"
            >
              <div className="text-3xl mb-4">⚙️</div>
              <h3 className="text-2xl font-semibold mb-3">Автоматизация бизнеса</h3>
              <p className="text-zinc-300 text-lg">Помогаю автоматизировать бизнес-процессы, чтобы экономить время и ресурсы</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-gradient-to-r from-zinc-800/50 to-zinc-700/50 rounded-2xl p-8 backdrop-blur-sm border border-zinc-700"
            >
              <div className="text-3xl mb-4">💼</div>
              <h3 className="text-2xl font-semibold mb-3">Мой кворк</h3>
              <p className="text-zinc-300 text-lg">Имею свой кворк, где продаю готовые решения для бизнеса</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-gradient-to-r from-zinc-800/50 to-zinc-700/50 rounded-2xl p-8 backdrop-blur-sm border border-zinc-700"
            >
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="text-2xl font-semibold mb-3">Готовые решения</h3>
              <p className="text-zinc-300 text-lg">Продаю готовые решения проблем, которые помогают бизнесам сразу начать работать</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="bg-gradient-to-r from-zinc-800/50 to-zinc-700/50 rounded-2xl p-8 backdrop-blur-sm border border-zinc-700"
            >
              <div className="text-3xl mb-4">💰</div>
              <h3 className="text-2xl font-semibold mb-3">Экономия времени и денег</h3>
              <p className="text-zinc-300 text-lg">Помогаю бизнесам экономить время и создаю системы, которые приносят клиентов и деньги</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center p-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            Свяжись со мной
          </h2>
          
          <div className="flex flex-col gap-4">
            <motion.a
              href="https://t.me/aessgaz"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full max-w-xs mx-auto bg-zinc-800 hover:bg-zinc-700 text-white rounded-2xl py-4 text-lg transition border border-zinc-700 hover:border-blue-500"
            >
              💬 Мой Telegram
            </motion.a>

            <motion.a
              href="https://t.me/aessspace"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full max-w-xs mx-auto bg-zinc-800 hover:bg-zinc-700 text-white rounded-2xl py-4 text-lg transition border border-zinc-700 hover:border-cyan-500"
            >
              📢 Канал aessspace
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center py-8 text-xs text-zinc-500 border-t border-zinc-800"
      >
        © 2025 aessspace — создано с душой 💫
      </motion.footer>
    </div>
  );
}
