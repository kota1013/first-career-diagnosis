'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Question, Priority } from '@/types';

export default function DiagnosisQuestions() {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | Priority[]>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showEncouragement, setShowEncouragement] = useState(false);

  useEffect(() => {
    fetch('/api/questions')
      .then(res => res.json())
      .then(data => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load questions:', err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    // 10問目（index=9）で励ましメッセージ
    if (currentIndex === 9 && !showEncouragement) {
      setShowEncouragement(true);
    }
  }, [currentIndex]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">質問を読み込んでいます...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers[currentQuestion?.id];
  const totalQuestions = questions.length;
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  const handleScaleAnswer = (value: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }));
  };

  const handlePriorityToggle = (value: Priority) => {
    const current = (answers[currentQuestion.id] as Priority[]) || [];
    if (current.includes(value)) {
      setAnswers(prev => ({
        ...prev,
        [currentQuestion.id]: current.filter(v => v !== value)
      }));
    } else if (current.length < 2) {
      setAnswers(prev => ({
        ...prev,
        [currentQuestion.id]: [...current, value]
      }));
    }
  };

  const canProceed = () => {
    if (!currentAnswer) return false;
    if (currentQuestion.type === 'priority') {
      return (currentAnswer as Priority[]).length === 2;
    }
    return true;
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowEncouragement(false);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setShowEncouragement(false);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const response = await fetch('/api/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers })
      });
      
      if (!response.ok) {
        throw new Error('診断に失敗しました');
      }
      
      const result = await response.json();
      
      // 結果をsessionStorageに保存
      sessionStorage.setItem('diagnosisResult', JSON.stringify(result));
      
      router.push('/result');
    } catch (error) {
      console.error('Submit error:', error);
      alert('診断の送信に失敗しました。もう一度お試しください。');
      setSubmitting(false);
    }
  };

  if (submitting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-700 font-semibold">診断結果を作成中...</p>
          <p className="text-gray-500 mt-2">少々お待ちください</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-xl font-bold text-gray-900">ファーストキャリア診断</h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 進捗バー */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-700">
              質問 {currentIndex + 1} / {totalQuestions}
            </span>
            <span className="text-sm text-gray-600">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* 励ましメッセージ（10問目のみ） */}
        {showEncouragement && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded">
            <p className="text-green-800 font-semibold">
              🎉 折り返し地点です！あと半分、頑張りましょう！
            </p>
          </div>
        )}

        {/* 質問カード */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {currentQuestion?.text}
          </h2>

          {currentQuestion?.type === 'scale' && (
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map(value => (
                <button
                  key={value}
                  onClick={() => handleScaleAnswer(value)}
                  className={`w-full p-4 rounded-lg border-2 transition ${
                    currentAnswer === value
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-lg">{value}</span>
                    <span className="text-gray-700">
                      {value === 5 && 'とても当てはまる'}
                      {value === 4 && 'やや当てはまる'}
                      {value === 3 && 'どちらともいえない'}
                      {value === 2 && 'あまり当てはまらない'}
                      {value === 1 && 'まったく当てはまらない'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {currentQuestion?.type === 'priority' && (
            <div>
              <p className="text-sm text-gray-600 mb-4">
                ※ 2つ選択してください（現在: {(currentAnswer as Priority[] || []).length}/2）
              </p>
              <div className="space-y-3">
                {currentQuestion.options?.map(option => {
                  const isSelected = (currentAnswer as Priority[] || []).includes(option.value as Priority);
                  return (
                    <button
                      key={option.value}
                      onClick={() => handlePriorityToggle(option.value as Priority)}
                      className={`w-full p-4 rounded-lg border-2 transition ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                            isSelected ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
                          }`}
                        >
                          {isSelected && (
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          )}
                        </div>
                        <span className="font-semibold text-lg">{option.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ナビゲーションボタン */}
        <div className="flex justify-between mt-8">
          <button
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            ← 戻る
          </button>
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="px-8 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {currentIndex === totalQuestions - 1 ? '診断結果を見る' : '次へ →'}
          </button>
        </div>
      </main>
    </div>
  );
}
