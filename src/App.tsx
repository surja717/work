import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Download,
  FileCheck2,
  Printer,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { CHECKLIST_SECTIONS, TOTAL_ITEMS } from './data/checklistData';
import { exportChecklistToPdf } from './utils/pdfExport';

const STORAGE_KEY = 'vikram_chopra_tenant_screening_v1';

function loadSavedState(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function App() {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(loadSavedState);
  const [savedNotice, setSavedNotice] = useState<boolean>(true);
  const [showResetModal, setShowResetModal] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
      setSavedNotice(true);
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds]);

  const completedCount = CHECKLIST_SECTIONS.reduce(
    (sum, section) =>
      sum + section.items.filter((item) => Boolean(checkedIds[item.id])).length,
    0
  );
  const completionPercentage = Math.round((completedCount / TOTAL_ITEMS) * 100);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleReset = () => {
    setCheckedIds({});
    localStorage.removeItem(STORAGE_KEY);
    setShowResetModal(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    exportChecklistToPdf(checkedIds);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Navigation & Action Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 no-print">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-semibold text-slate-900 block leading-tight">
                Tenant Screening Checklist
              </span>
              <span className="text-xs text-slate-500">Created for Vikram Chopra</span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-slate-500" />
              <span>Print Checklist</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download as PDF</span>
            </button>

            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-rose-600 bg-rose-50 border border-rose-200/70 rounded-lg hover:bg-rose-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Checklist</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Dashboard Hero & Progress Card */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 print-shadow-none">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Tenant Screening Checklist
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                A practical checklist for landlords and property managers
              </p>
            </div>

            <div className="flex items-center gap-4 bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3 self-start md:self-auto">
              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Completion
                </div>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-bold text-emerald-600">
                    {completionPercentage}%
                  </span>
                  <span className="text-sm font-medium text-slate-600">
                    ({completedCount} / {TOTAL_ITEMS} tasks)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${completionPercentage}%` }}
                role="progressbar"
                aria-valuenow={completionPercentage}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              {/* Quick Section Navigation */}
              <nav className="flex flex-wrap items-center gap-2 no-print" aria-label="Sections">
                {CHECKLIST_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="text-xs font-medium text-slate-600 hover:text-emerald-700 bg-slate-100 hover:bg-emerald-50 px-2.5 py-1 rounded-md transition-colors"
                  >
                    {sec.partLabel}
                  </a>
                ))}
              </nav>

              {/* Progress Saved Indicator */}
              {savedNotice && (
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 no-print">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Progress saved</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Checklist Sections */}
        <div className="space-y-6">
          {CHECKLIST_SECTIONS.map((section) => {
            const sectionCompleted = section.items.filter(
              (item) => Boolean(checkedIds[item.id])
            ).length;

            return (
              <section
                key={section.id}
                id={section.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden scroll-mt-20 print-shadow-none print-break-inside-avoid"
              >
                {/* Section Header */}
                <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-900 text-white">
                        {section.partLabel}
                      </span>
                      <h2 className="text-lg font-semibold text-slate-900">
                        {section.title}
                      </h2>
                    </div>
                    {section.subtitle && (
                      <p className="mt-1.5 text-sm text-slate-600 italic">
                        {section.subtitle}
                      </p>
                    )}
                  </div>

                  <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 rounded-full px-3 py-1 self-start sm:self-center shrink-0">
                    {sectionCompleted} / {section.items.length} done
                  </span>
                </div>

                {/* Section Body */}
                {section.type === 'questions' ? (
                  <div className="p-6 grid grid-cols-1 gap-3.5">
                    {section.items.map((item) => {
                      const isChecked = Boolean(checkedIds[item.id]);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          className={`w-full text-left rounded-xl border p-4 transition-all flex items-start gap-4 cursor-pointer ${
                            isChecked
                              ? 'bg-emerald-50/60 border-emerald-200 shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${
                              isChecked
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {isChecked ? <Check className="w-4 h-4" /> : item.number}
                          </span>
                          <span
                            className={`text-sm sm:text-base leading-relaxed flex-1 ${
                              isChecked
                                ? 'text-emerald-950 font-medium'
                                : 'text-slate-800'
                            }`}
                          >
                            {item.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {section.items.map((item) => {
                      const isChecked = Boolean(checkedIds[item.id]);
                      return (
                        <label
                          key={item.id}
                          className={`flex items-start gap-4 px-6 py-4 cursor-pointer transition-colors ${
                            isChecked
                              ? 'bg-emerald-50/50 hover:bg-emerald-50/80'
                              : 'hover:bg-slate-50/70'
                          }`}
                        >
                          <div className="pt-0.5 shrink-0">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleItem(item.id)}
                              className="sr-only"
                            />
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                                isChecked
                                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                                  : 'bg-white border-slate-300 hover:border-emerald-500'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </div>
                          </div>

                          <div className="text-sm sm:text-base leading-relaxed flex-1">
                            {item.title && (
                              <span
                                className={`font-semibold mr-1.5 ${
                                  isChecked ? 'text-emerald-900' : 'text-slate-900'
                                }`}
                              >
                                {item.title}:
                              </span>
                            )}
                            <span
                              className={
                                isChecked ? 'text-emerald-800' : 'text-slate-700'
                              }
                            >
                              {item.description}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {/* Compliance Notice */}
        <aside className="bg-slate-100/80 border border-slate-200 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-600">
          <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
          <p>
            <span className="font-semibold text-slate-700">Compliance Notice:</span>{' '}
            Landlords and property managers must apply screening criteria consistently to
            every applicant and verify compliance with applicable federal, state, and local
            housing laws.
          </p>
        </aside>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-slate-500">
          <span>Created for Vikram Chopra</span>
          <span>Attribution: Exit9to5</span>
        </div>
      </footer>

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
        >
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-sm w-full p-6 space-y-4">
            <h3 id="reset-modal-title" className="text-lg font-semibold text-slate-900">
              Reset Checklist?
            </h3>
            <p className="text-sm text-slate-600">
              This will clear all checked items and reset your progress to 0%. This action
              cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 text-sm font-medium text-white bg-rose-600 rounded-lg hover:bg-rose-700 transition-colors cursor-pointer"
              >
                Reset All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
