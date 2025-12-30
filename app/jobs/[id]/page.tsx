'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Job, Role } from '@/types';

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'roles'>('overview');

  useEffect(() => {
    if (!params.id) return;

    fetch(`/api/jobs/${params.id}`)
      .then(res => {
        if (!res.ok) throw new Error('Job not found');
        return res.json();
      })
      .then(data => {
        setJob(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load job:', err);
        setLoading(false);
      });
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">職業が見つかりません</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            トップに戻る
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600">
            ファーストキャリア診断
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* パンくず */}
        <div className="mb-6 text-sm text-gray-600">
          <Link href="/" className="hover:text-blue-600">トップ</Link>
          <span className="mx-2">/</span>
          <span>{job.name}</span>
        </div>

        {/* タイトル */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {job.name}
          </h1>
          <p className="text-xl text-gray-600">
            {job.shortDesc}
          </p>
        </div>

        {/* タブナビゲーション */}
        <div className="border-b border-gray-200 mb-8">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-3 font-semibold border-b-2 transition ${
                activeTab === 'overview'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              概要・リアル
            </button>
            <button
              onClick={() => setActiveTab('roles')}
              className={`px-4 py-3 font-semibold border-b-2 transition ${
                activeTab === 'roles'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              役割で分岐
            </button>
          </div>
        </div>

        {/* 概要タブ */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* 一言で言うと */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>📌</span> 一言で言うと
              </h2>
              <p className="text-gray-700 text-lg">
                {job.sections.summary}
              </p>
            </div>

            {/* 仕事のリアル */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>⏰</span> 仕事のリアル（1日の流れ）
              </h2>
              <p className="text-gray-700 whitespace-pre-line">
                {job.sections.reality}
              </p>
            </div>

            {/* きついポイント */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>⚠️</span> きついポイント（体感翻訳）
              </h2>
              <div className="text-gray-700 whitespace-pre-line">
                {job.sections.painPoints}
              </div>
            </div>
          </div>
        )}

        {/* 役割タブ */}
        {activeTab === 'roles' && (
          <div className="space-y-4">
            <p className="text-gray-600 mb-6">
              同じ職業でも、役割によって求められる能力が変わります。<br />
              クリックすると詳細が表示されます。
            </p>

            {job.roles.map(role => (
              <div
                key={role.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer"
                onClick={() => setSelectedRole(selectedRole?.id === role.id ? null : role)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {role.name}
                    </h3>
                    <p className="text-gray-600">{role.shortDesc}</p>
                  </div>
                  <span className="text-2xl text-gray-400">
                    {selectedRole?.id === role.id ? '▼' : '▶'}
                  </span>
                </div>

                {/* 展開内容 */}
                {selectedRole?.id === role.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="bg-blue-50 p-4 rounded">
                      <h4 className="font-semibold text-blue-900 mb-2">
                        この役割で求められる水準
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>構造化力: {role.required.V1.toFixed(1)}</div>
                        <div>正確性: {role.required.V2.toFixed(1)}</div>
                        <div>やり切り力: {role.required.V3.toFixed(1)}</div>
                        <div>変化対応力: {role.required.V4.toFixed(1)}</div>
                        <div>調整力: {role.required.V5.toFixed(1)}</div>
                        <div>説得力: {role.required.V6.toFixed(1)}</div>
                        <div>FB耐性: {role.required.V7.toFixed(1)}</div>
                        <div>学習力: {role.required.V8.toFixed(1)}</div>
                      </div>
                      {role.blockers.length > 0 && (
                        <p className="text-red-700 text-sm mt-2">
                          ⚠️ 特に重要: {role.blockers.join(', ')}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 次に見るべき選択肢 */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span>🔗</span> 次に見るべき選択肢
          </h2>
          <div className="space-y-4">
            {job.nextLinks.map((link, idx) => {
              // 次に見る職業のデータ取得は簡易版として名前だけ表示
              return (
                <div key={idx} className="border-l-4 border-blue-500 pl-4">
                  <Link
                    href={`/jobs/${link.jobId}`}
                    className="text-lg font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                  >
                    {link.jobId}
                  </Link>
                  <p className="text-gray-600 text-sm mt-1">
                    理由: {link.why}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ナビゲーションボタン */}
        <div className="mt-12 flex justify-between">
          <button
            onClick={() => router.back()}
            className="px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition"
          >
            ← 戻る
          </button>
          <Link
            href="/diagnosis"
            className="px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            もう一度診断する
          </Link>
        </div>
      </main>

      {/* 役割詳細モーダル（簡易版として展開式で実装済み） */}
    </div>
  );
}
