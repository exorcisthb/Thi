import type { QuestionSet } from '../types';

interface CustomPEListProps {
  subject: string;
  customSets: QuestionSet[];
  onBack: () => void;
  onSelectSet: (setId: string) => void;
}

export default function CustomPEList({
  subject,
  customSets,
  onBack,
  onSelectSet,
}: CustomPEListProps) {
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
              ✨ Đề tự tạo – {subject}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Danh sách các đề luyện tập tự tạo theo topic, kèm đề bài đầy đủ dữ kiện và lời giải mẫu song ngữ Việt/Anh.
            </p>
          </div>
        </div>
      </div>

      {customSets.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center shadow-sm">
          <p className="text-gray-500 dark:text-gray-400">Chưa có đề tự tạo nào.</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
          {customSets.map((set, index) => (
            <button
              key={set.id}
              onClick={() => onSelectSet(set.id)}
              className={`w-full text-left flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                index !== customSets.length - 1 ? 'border-b border-gray-100 dark:border-gray-700' : ''
              }`}
            >
              <div className="w-11 h-11 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600 dark:text-indigo-300 font-bold flex-shrink-0">
                ✨
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                  {set.name}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {set.questions.length} câu hỏi{set.peSolution ? ' • Có đáp án PE song ngữ' : ''}
                </p>
              </div>
              <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                Mở đề →
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
