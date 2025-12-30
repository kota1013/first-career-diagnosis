import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            ファーストキャリア診断
          </h1>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        {/* ヒーローセクション */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            あなたに合った<br className="sm:hidden" />
            ファーストキャリアを見つけよう
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            才能判定ではなく、「消耗しやすさ」から考える
          </p>
          <p className="text-lg text-gray-500">
            役割や環境で変わる。だから可能性を狭めない。
          </p>
        </div>

        {/* 特徴カード */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-semibold text-lg mb-2">断定しない</h3>
            <p className="text-gray-600 text-sm">
              「向いてない」ではなく「今の状態では消耗しやすい」という表現
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-3">🔄</div>
            <h3 className="font-semibold text-lg mb-2">役割で変わる</h3>
            <p className="text-gray-600 text-sm">
              同じ職業でも役割次第で適性は変化します
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-3">📊</div>
            <h3 className="font-semibold text-lg mb-2">14職業を網羅</h3>
            <p className="text-gray-600 text-sm">
              コンサル、商社、メーカー、エンジニアなど幅広く対応
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/diagnosis"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-12 py-4 rounded-lg text-lg transition shadow-lg hover:shadow-xl"
          >
            無料で診断する
          </Link>
          <p className="text-gray-500 text-sm mt-4">
            所要時間: 約5分 / 質問数: 21問
          </p>
        </div>

        {/* 診断の流れ */}
        <div className="mt-16 bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold text-center mb-8">診断の流れ</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                1
              </div>
              <div>
                <h4 className="font-semibold mb-1">質問に回答</h4>
                <p className="text-gray-600 text-sm">
                  21問の質問に5段階で回答（最後の質問は2つ選択）
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                2
              </div>
              <div>
                <h4 className="font-semibold mb-1">あなたのタイプを判定</h4>
                <p className="text-gray-600 text-sm">
                  8つの変数からクラスターを判定し、強み・消耗ポイントを提示
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                3
              </div>
              <div>
                <h4 className="font-semibold mb-1">職業候補を確認</h4>
                <p className="text-gray-600 text-sm">
                  3〜5つの職業候補と、それぞれの向いてる役割を表示
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                4
              </div>
              <div>
                <h4 className="font-semibold mb-1">詳細を深掘り</h4>
                <p className="text-gray-600 text-sm">
                  気になる職業の詳細ページで、リアルな仕事内容を確認
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* フッター */}
      <footer className="bg-gray-100 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600 text-sm">
          <p>© 2024 ファーストキャリア診断. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
