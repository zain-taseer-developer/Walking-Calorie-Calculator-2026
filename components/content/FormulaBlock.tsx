interface FormulaBlockProps {
  title?: string;
  formulas: string[];
  description?: string;
}

export function FormulaBlock({
  title,
  formulas,
  description,
}: FormulaBlockProps) {
  return (
    <div className="not-prose my-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {(title || description) && (
        <div className="border-b border-slate-200 px-5 py-3 dark:border-slate-800">
          {title && (
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-700 dark:text-slate-200">
              {title}
            </h3>
          )}
          {description && (
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>
      )}
      <div className="space-y-2 p-3 sm:p-4">
        {formulas.map((formula, index) => (
          <div
            key={`${index}-${formula}`}
            className="overflow-x-auto rounded-xl border border-brand-100 bg-brand-50 px-4 py-3 text-center font-mono text-sm font-bold text-brand-800 dark:border-brand-900/60 dark:bg-brand-950/40 dark:text-brand-200 sm:text-base"
          >
            {formula}
          </div>
        ))}
      </div>
    </div>
  );
}
