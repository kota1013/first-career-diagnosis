// 型定義
export type QuestionType = 'scale' | 'priority';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: { value: string; label: string }[];
}

export interface VariableScore {
  V1: number; // 構造化・整理
  V2: number; // 正確性・反復耐性
  V3: number; // 締切・やり切り
  V4: number; // 曖昧・変化耐性
  V5: number; // 調整・摩擦耐性
  V6: number; // 説得・説明力
  V7: number; // フィードバック耐性
  V8: number; // 学習継続力
}

export interface JobRequirement extends VariableScore {
  blockers: (keyof VariableScore)[];
}

export interface Role {
  id: string;
  name: string;
  shortDesc: string;
  required: VariableScore;
  blockers: (keyof VariableScore)[];
}

export interface Job {
  id: string;
  name: string;
  shortDesc: string;
  cluster: string;
  required: VariableScore;
  blockers: (keyof VariableScore)[];
  sections: {
    summary: string;
    reality: string;
    painPoints: string;
  };
  roles: Role[];
  nextLinks: {
    jobId: string;
    why: string;
  }[];
}

export interface Cluster {
  id: string;
  name: string;
  oneLiner: string;
  strengths: string[];
  drains: string[];
}

export type Priority = 'stability' | 'region' | 'income' | 'growth' | 'certainty';

export interface DiagnosisAnswers {
  [key: string]: number | Priority[];
}

export type MatchLabel = '成立' | '努力が必要' | '消耗リスク高' | '非推奨';

export interface JobMatch {
  job: Job;
  label: MatchLabel;
  diff: Partial<Record<keyof VariableScore, number>>;
  reasons: string[];
  warnings: string[];
  suggestedRole: string;
}

export interface DiagnosisResult {
  cluster: Cluster;
  userVars: VariableScore;
  matches: JobMatch[];
  priorities: Priority[];
  warnings: string[];
}
