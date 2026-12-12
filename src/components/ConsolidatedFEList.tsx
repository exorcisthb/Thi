import type { QuestionSet } from '../types';

interface ConsolidatedFEListProps {
  subject: string;
  consolidatedSets: QuestionSet[];
  onBack: () => void;
  onSelectSet: (setId: string) => void;
}

function getBadgeIcon(id: string): string {
  if (id.includes('cong-thuc')) return '📐';
  if (id.includes('true-false')) return '✅';
  return '📚';
}

export default function ConsolidatedFEList({
  subject,
  consolidatedSets,
  onBack,
  onSelectSet,
}: ConsolidatedFEListProps) {
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
        <div className="flex items-start gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors mt-1"
            title={`Quay lại ${subject}`}
          >
            <svg className="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              📚 Suộc tổng hợp – {subject}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Tổng hợp toàn bộ câu hỏi FE từ 2023 đến FA26 đã lọc trùng lặp, kèm bản lọc riêng Công thức &amp; Tính toán và True / False.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
        {consolidatedSets.map((set, index) => (
          <button
            key={set.id}
            onClick={() => onSelectSet(set.id)}
            className={`w-full text-left flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
              index !== consolidatedSets.length - 1 ? 'border-b border-gray-100 dark:border-gray-700' : ''
            }`}
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-700 dark:text-emerald-300 font-bold flex-shrink-0 text-lg">
              {getBadgeIcon(set.id)}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                {set.name}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {set.questions.length} câu hỏi • Lọc từ 21 bộ đề (2023 – FA26)
              </p>
            </div>
            <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 flex-shrink-0">
              Mở bộ đề →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
