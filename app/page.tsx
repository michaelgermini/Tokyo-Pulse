export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Tokyo Pulse
            </h1>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-gray-900">ホーム</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">記事</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">カテゴリー</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">お問い合わせ</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section - Japanese CM Style ド派手バージョン */}
        <section className="mb-12 text-center relative overflow-hidden">
          {/* Sakura Particles */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="sakura-particle">🌸</div>
            <div className="sakura-particle">✨</div>
            <div className="sakura-particle">🌸</div>
            <div className="sakura-particle">⭐</div>
            <div className="sakura-particle">🌸</div>
            <div className="sakura-particle">✨</div>
            <div className="sakura-particle">🌸</div>
            <div className="sakura-particle">⭐</div>
            <div className="sakura-particle">🌸</div>
          </div>

          <div className="animate-rainbow-bg rounded-3xl p-8 md:p-12 mb-8 shadow-2xl relative">
            <div className="absolute inset-0 bg-black/20 rounded-3xl"></div>
            <div className="relative">
              <h1 className="text-4xl md:text-7xl font-black text-flash mb-4 leading-tight drop-shadow-2xl animate-bounce-hard">
                ドカーーーン！💥<br />
                <span className="text-yellow-300 animate-pulse-glow">Tokyo Pulse</span>
              </h1>
              <p className="text-xl md:text-3xl text-white font-black mb-6 drop-shadow-lg animate-shake">
                読むたび爆アガリ！📱💥 超速トレンドがここに！🚀
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <span className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-black text-lg animate-pulse border-2 border-yellow-400">
                  ピコーン！🎯
                </span>
                <span className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-black text-lg animate-pulse border-2 border-pink-400">
                  ドカーン！💥
                </span>
                <span className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-black text-lg animate-pulse border-2 border-blue-400">
                  キラキラ～✨
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-yellow-400 hover:bg-yellow-300 text-black font-black px-10 py-5 rounded-full text-2xl shadow-2xl transform hover:scale-110 transition-all animate-pulse-glow hover-explode border-4 border-yellow-600">
                  今すぐ読む！🚀🔥
                </button>
                <button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-black px-10 py-5 rounded-full text-2xl border-4 border-white shadow-2xl transform hover:scale-110 transition-all animate-pulse-glow hover-flash">
                  体験する！👀✨
                </button>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gradient-to-br from-blue-400 to-purple-600 p-6 rounded-2xl text-white text-center shadow-2xl animate-pulse-glow hover-explode cursor-pointer transform hover:scale-105 transition-all">
              <div className="text-5xl mb-3 animate-bounce">📱💥</div>
              <h3 className="text-xl font-black mb-2 animate-shake">バーーーン！スマホでパッと！</h3>
              <p className="text-sm font-bold">いつでもどこでも日本がここに！ピコーン！🎯</p>
            </div>
            <div className="bg-gradient-to-br from-green-400 to-blue-600 p-6 rounded-2xl text-white text-center shadow-2xl animate-pulse-glow hover-explode cursor-pointer transform hover:scale-105 transition-all">
              <div className="text-5xl mb-3 animate-bounce">🎯🚀</div>
              <h3 className="text-xl font-black mb-2 animate-shake">ドカーン！最新トレンド</h3>
              <p className="text-sm font-bold">文化・エンタメ全部入り！超速更新！⚡</p>
            </div>
            <div className="bg-gradient-to-br from-pink-400 to-red-600 p-6 rounded-2xl text-white text-center shadow-2xl animate-pulse-glow hover-explode cursor-pointer transform hover:scale-105 transition-all">
              <div className="text-5xl mb-3 animate-bounce">🌸✨</div>
              <h3 className="text-xl font-black mb-2 animate-shake">キラキラ輝く毎日</h3>
              <p className="text-sm font-bold">あなたに素敵な時間を！ワクワクが止まらない！💖</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500 border-4 border-yellow-600 rounded-2xl p-6 mb-8 animate-rainbow-bg shadow-2xl">
            <h2 className="text-2xl md:text-4xl font-black text-white mb-4 drop-shadow-lg animate-shake">
              🎉 ワクワクが止まらない！バーーーン！🎊
            </h2>
            <p className="text-lg md:text-xl text-white font-black drop-shadow-md">
              読めば読むほどハマる！超楽しいコンテンツをお届けします 📖✨💥
            </p>
            <div className="mt-4 flex justify-center">
              <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full font-bold animate-pulse">
                えっ⁉️ こんな雑誌見たことない！ド派手すぎ！📢
              </span>
            </div>
          </div>
        </section>

        {/* Featured Article - 爆アガリバージョン */}
        <section className="mb-12">
          <article className="bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 rounded-3xl p-6 md:p-8 shadow-2xl animate-pulse-glow relative overflow-hidden">
            {/* Explosion Effect */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-4 left-4 text-4xl animate-bounce">💥</div>
              <div className="absolute top-4 right-4 text-3xl animate-bounce-hard">✨</div>
              <div className="absolute bottom-4 left-4 text-3xl animate-shake">🚀</div>
              <div className="absolute bottom-4 right-4 text-4xl animate-pulse">🔥</div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 relative">
              <div className="md:w-1/3">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 h-48 md:h-64 rounded-2xl flex items-center justify-center shadow-2xl animate-pulse-glow border-4 border-white">
                  <span className="text-black text-2xl font-black animate-shake">🎯 注目！</span>
                </div>
              </div>
              <div className="md:w-2/3">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-black animate-flash border-2 border-yellow-400">
                    🔥 テクノロジー
                  </span>
                  <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-bold">
                    2024.01.15
                  </span>
                </div>
                <h2 className="text-xl md:text-3xl font-black text-white mb-4 leading-tight drop-shadow-lg animate-shake">
                  💥 ドカーン！新技術炸裂！Next.js 14で日本のWeb開発が爆アガリ！
                </h2>
                <p className="text-white mb-4 leading-relaxed font-bold drop-shadow-md">
                  App Routerの導入でパフォーマンスがバーーーン！✨ 日本語SEOも超進化！
                  読むだけでテンション爆上げ！ワクワクが止まらない！🚀🎉
                </p>
                <a href="#" className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-8 py-4 rounded-full font-black text-xl hover:from-yellow-500 hover:to-orange-600 transform hover:scale-110 transition-all shadow-2xl animate-pulse-glow border-4 border-white hover-explode">
                  今すぐ読む！📖💥
                </a>
              </div>
            </div>
          </article>
        </section>

        {/* Recent Articles - ド派手バージョン */}
        <section>
          <h2 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 mb-8 text-center animate-shake drop-shadow-lg">
            🔥 バーーーン！超楽しい最新記事！ドカーン！🎉
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "🎵 ピコーン！J-POPトレンド炸裂！", desc: "今話題アーティストから隠れた名曲まで全部チェック！ワクワクMAX！", emoji: "🎶💥", bg: "from-pink-500 to-red-600" },
              { title: "🍜 ドーン！ご当地グルメ大爆走！", desc: "日本全国絶品グルメ巡礼！あなたの舌が歓喜の舞！", emoji: "🍱🚀", bg: "from-orange-500 to-red-600" },
              { title: "🎌 バーーン！伝統×革新の超融合！", desc: "古き良き日本心と最新テクノロジーの素敵出会い！", emoji: "⚡✨", bg: "from-blue-500 to-purple-600" }
            ].map((article, i) => (
              <article key={i} className={`bg-gradient-to-br ${article.bg} border-4 border-white rounded-3xl p-6 hover:shadow-2xl transition-all transform hover:scale-110 hover:rotate-2 animate-pulse-glow shadow-2xl`}>
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 h-32 rounded-2xl mb-4 flex items-center justify-center shadow-2xl animate-bounce-hard border-4 border-white">
                  <span className="text-black text-4xl font-black animate-shake">{article.emoji}</span>
                </div>
                <h3 className="text-lg md:text-xl font-black text-white mb-3 leading-tight drop-shadow-lg animate-flash">
                  {article.title}
                </h3>
                <p className="text-white text-sm mb-4 leading-relaxed font-bold drop-shadow-md">
                  {article.desc}
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                    2024.01.{10 + i}
                  </span>
                  <a href="#" className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-3 rounded-full font-black text-lg hover:from-yellow-500 hover:to-orange-600 transform hover:scale-110 transition-all shadow-2xl animate-pulse-glow border-4 border-white hover-explode">
                    読む！📖💥
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 text-white mt-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-transparent to-blue-500/10"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-black mb-4">
              🎉 ワクワクが止まらない！日本を楽しもう！🎉
            </h3>
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              <span className="bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold">#日本オンラインマガジン</span>
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold">#ドキドキ読書</span>
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">#ワクワク毎日</span>
              <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-bold">#トレンド速報</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                ✨ Tokyo Pulse
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                読むたびにドキドキ！📱💥 超楽しいコンテンツであなたの毎日をキラキラ輝かせます！
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 flex items-center gap-2">
                🎯 人気カテゴリー
              </h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-pink-400 transition-colors">🚀 テクノロジー</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">🎵 カルチャー</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">💼 ビジネス</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 flex items-center gap-2">
                🔗 リンク
              </h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">📋 プライバシーポリシー</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">📜 利用規約</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">💬 お問い合わせ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 flex items-center gap-2">
                📱 フォローしよう！
              </h4>
              <p className="text-gray-300 text-sm mb-4">
                最新記事の更新情報をお届けします。ドキドキが止まらない！
              </p>
              <button className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-6 py-3 rounded-full font-bold hover:from-pink-600 hover:to-red-600 transform hover:scale-105 transition-all shadow-lg">
                今すぐフォロー！🎉
              </button>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm mb-4">
              © 2024 Tokyo Pulse. ワクワクを届けます！✨
            </p>
            <div className="flex justify-center gap-4 text-2xl">
              <span>🎈</span>
              <span>🎉</span>
              <span>✨</span>
              <span>🚀</span>
              <span>💫</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

