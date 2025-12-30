import Link from 'next/link';

export default function DiagnosisIntro() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600">
            ファーストキャリア診断
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8 sm:p-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            診断を始める前に
          </h1>

          <div className="mb-8">
            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6">
              <p className="text-blue-900 font-semibold mb-2">
                💡 この診断の考え方
              </p>
              <p className="text-blue-800 text-sm">
                これは才能判定ではありません。<br />
                「今の状態で、どの職業・役割だと消耗しやすいか」を確認するものです。<br />
                役割や環境が変われば、適性も変わります。
              </p>
            </div>

            <h2 className="text-xl font-semibold mb-4">回答のルール</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-semibold">1.</span>
                <span>全部で<strong>21問</strong>あります（所要時間: 約5分）</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-semibold">2.</span>
                <span>Q1〜Q20は<strong>5段階</strong>で回答してください</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-semibold">3.</span>
                <span>Q21は優先したいものを<strong>2つ選択</strong>してください</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-semibold">4.</span>
                <span>正解はありません。<strong>直感で素直に</strong>答えてください</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-semibold">5.</span>
                <span>「戻る」ボタンで前の質問に戻れます</span>
              </li>
            </ul>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">5段階の目安</h2>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-3">
                <span className="font-semibold w-4">5</span>
                <span>とても当てはまる</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold w-4">4</span>
                <span>やや当てはまる</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold w-4">3</span>
                <span>どちらともいえない</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold w-4">2</span>
                <span>あまり当てはまらない</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold w-4">1</span>
                <span>まったく当てはまらない</span>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/diagnosis/q"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-4 rounded-lg text-lg transition shadow-lg hover:shadow-xl"
            >
              診断を開始する
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
