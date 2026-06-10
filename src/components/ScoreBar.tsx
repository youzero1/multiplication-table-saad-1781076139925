import clsx from 'clsx';

type ScoreBarProps = {
  score: number;
};

export default function ScoreBar({ score }: ScoreBarProps) {
  const color =
    score >= 90
      ? 'bg-emerald-500'
      : score >= 75
      ? 'bg-blue-500'
      : score >= 60
      ? 'bg-amber-500'
      : 'bg-red-500';

  return (
    <div className="flex items-center gap-2">
      <div className="w-20 bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className={clsx('h-2 rounded-full transition-all duration-300', color)}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="text-sm font-medium text-gray-700 w-8 text-right">{score}</span>
    </div>
  );
}
