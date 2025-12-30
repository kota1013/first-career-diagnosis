'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { DiagnosisResult, MatchLabel } from '@/types';

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [showDebug, setShowDebug] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem('diagnosisResult');
    if (!stored) {
      router.push('/diagnosis');
      return;
    }
    setResult(JSON.parse(stored));
  }, [router]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const getLabelColor = (label: MatchLabel) => {
    switch (label) {
      case '成立':
        return 'bg-green-100 text-green-800 border-green-300';
      case '努力が必要':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case '消耗リスク高':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600">
            ファーストキャリア診断
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* タイトル */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            診断結果
          </h1>
          <p className="text-gray-600">
            あなたに合ったファーストキャリアの候補をご紹介します
          </p>
        </div>

        {/* 重要な注意書き */}
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-8 rounded">
          <p className="text-amber-900 font-semibold">
            ※ これは才能判定ではなく、「消耗しやすさ」の傾向です。<br />
            役割や環境で変わります。可能性を狭めずに参考にしてください。
          </p>
        </div>

        {/* 全体警告 */}
        {result.warnings.length > 0 && (
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8 rounded">
            <h3 className="font-semibold text-blue-900 mb-2">💡 優先事項に基づくアドバイス</h3>
            {result.warnings.map((warning, idx) => (
              <p key={idx} className="text-blue-800 text-sm">
                • {warning}
              </p>
            ))}
          </div>
        )}

        {/* クラスターカード */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">🎯</span>
            <h2 className="text-2xl font-bold text-gray-900">
              あなたのタイプ: {result.cluster.name}
            </h2>
          </div>
          <p className="text-lg text-gray-700 mb-6">
            {result.cluster.oneLiner}
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-green-700 mb-2 flex items-center gap-2">
                <span>✅</span> 強み
              </h3>
              <ul className="space-y-1">
                {result.cluster.strengths.map((s, idx) => (
                  <li key={idx} className="text-gray-700">• {s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-orange-700 mb-2 flex items-center gap-2">
                <span>⚠️</span> 消耗しやすい状況
              </h3>
              <ul className="space-y-1">
                {result.cluster.drains.map((d, idx) => (
                  <li key={idx} className="text-gray-700">• {d}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* デバッグ表示トグル（開発用） */}
        <div className="mb-4">
          <button
            onClick={() => setShowDebug(!showDebug)}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            {showDebug ? '変数を非表示' : '変数を表示（開発用）'}
          </button>
        </div>

        {showDebug && (
          <div className="bg-gray-100 p-4 rounded mb-8 text-xs font-mono">
            <h4 className="font-bold mb-2">8変数スコア:</h4>
            {Object.entries(result.userVars).map(([key, value]) => (
              <div key={key}>
                {key}: {value.toFixed(2)}
              </div>
            ))}
          </div>
        )}

        {/* 職業候補カード */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">
            あなたに合う職業候補
          </h2>

          {result.matches.map((match, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-lg p-6">
              {/* ヘッダー */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {match.job.name}
                  </h3>
                  <p className="text-gray-600">{match.job.shortDesc}</p>
                </div>
                <span
                  className={`px-4 py-2 rounded-full border-2 font-semibold text-sm whitespace-nowrap ml-4 ${getLabelColor(
                    match.label
                  )}`}
                >
                  {match.label}
                </span>
              </div>

              {/* 合う理由 */}
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <span className="text-green-600">✓</span> 合う理由
                </h4>
                <ul className="space-y-1">
                  {match.reasons.map((reason, ridx) => (
                    <li key={ridx} className="text-gray-700 text-sm">
                      • {reason}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 注意点 */}
              {match.warnings.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold text-orange-700 mb-2 flex items-center gap-2">
                    <span>⚠️</span> 注意点
                  </h4>
                  <ul className="space-y-1">
                    {match.warnings.map((warning, widx) => (
                      <li key={widx} className="text-gray-700 text-sm">
                        • {warning}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 向いてる役割 */}
              <div className="mb-4">
                <h4 className="font-semibold text-blue-700 mb-2">
                  💼 向いてる役割
                </h4>
                <p className="text-gray-700 text-sm">
                  {match.suggestedRole}
                </p>
              </div>

              {/* 詳細ボタン */}
              <div className="flex gap-3">
                <Link
                  href={`/jobs/${match.job.id}`}
                  className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
                >
                  詳細を見る
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* 結果保存ボタン（未実装） */}
        <div className="mt-12 text-center">
          <button
            onClick={() => alert('この機能は後日実装予定です')}
            className="bg-gray-600 hover:bg-gray-700 text-white font-semibold px-8 py-3 rounded-lg transition"
          >
            結果を保存する（無料）
          </button>
          <p className="text-gray-500 text-sm mt-2">
            ※ 保存機能は開発中です
          </p>
        </div>

        {/* 最初からやり直す */}
        <div className="mt-8 text-center">
          <Link
            href="/diagnosis"
            className="text-blue-600 hover:text-blue-700 underline"
          >
            最初からやり直す
          </Link>
        </div>
      </main>
    </div>
  );
}
