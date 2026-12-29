import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Download,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CHECKLIST_SECTIONS, TOTAL_ITEMS } from './data/checklistData';
import { exportChecklistToPdf } from './utils/pdfExport';

const STORAGE_KEY = 'vikram_chopra_tenant_screening_v1';

const SECTION_DISPLAY_TITLES: Record<string, string> = {
  'part-1': 'Tenant Screening Criteria',
  'part-2': 'Previous Landlord Questions',
  'part-3': 'Property Inspection Readiness',
  'part-4': 'Move-In Day Protection',
};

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
  const [showResetModal, setShowResetModal] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds]);

  const completedCount = CHECKLIST_SECTIONS.reduce(
    (sum, section) =>
      sum + section.items.filter((item) => Boolean(checkedIds[item.id])).length,
    0
  );
  const remainingCount = TOTAL_ITEMS - completedCount;
  const completionPercentage = Math.round((completedCount / TOTAL_ITEMS) * 100);
  const isAllComplete = completedCount === TOTAL_ITEMS;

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

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1D1B] flex flex-col">
      {/* Main Container */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        {/* Welcome Header */}
        <header className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wide uppercase text-[#1B4332] bg-[#1B4332]/8 px-3 py-1 rounded-full">
                <span>Property Management Playbook</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141513]">
                Tenant Screening Checklist
              </h1>
              <p className="text-base text-[#5C5E58] max-w-xl leading-relaxed">
                A smarter, simpler way to prepare for your next tenant.
              </p>
            </div>

            {/* Minimal Action Bar */}
            <div className="flex items-center gap-2 flex-wrap no-print pt-1">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#3F413D] bg-white border border-[#E6E4DD] rounded-xl hover:bg-[#F4F3EE] hover:border-[#D5D2C8] transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-[#5C5E58]" />
                <span>Print</span>
              </button>

              <button
                type="button"
                onClick={() => exportChecklistToPdf(checkedIds)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1B4332] rounded-xl hover:bg-[#143326] transition-all shadow-[0_1px_2px_rgba(27,67,50,0.2)] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>

              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setShowResetModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#7A7C75] hover:text-[#B91C1C] bg-transparent hover:bg-[#FEF2F2] rounded-xl transition-colors cursor-pointer"
                  title="Reset Checklist"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Compact Progress Overview Card */}
          <div className="bg-white rounded-2xl border border-[#E6E4DD] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] print-shadow-none">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-3.5">
              <div className="flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1B4332]">
                  {completionPercentage}%
                </span>
                <span className="text-sm text-[#5C5E58]">
                  <strong className="font-medium text-[#1C1D1B]">{completedCount}</strong> completed
                  <span className="mx-1.5 text-[#D5D2C8]">•</span>
                  <strong className="font-medium text-[#1C1D1B]">{remainingCount}</strong> remaining
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] no-print">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Progress saved</span>
              </div>
            </div>

            <div className="w-full h-2 bg-[#EFECE6] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1B4332] rounded-full transition-all duration-500 ease-out"
                style={{ width: `${completionPercentage}%` }}
                role="progressbar"
                aria-valuenow={completionPercentage}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>

          {/* Refined Completion Experience */}
          {isAllComplete && (
            <div className="bg-[#1B4332] text-white rounded-2xl p-5 sm:p-6 shadow-[0_4px_14px_rgba(27,67,50,0.16)] flex items-center justify-between gap-4 animate-check-pop">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-base font-semibold tracking-tight">
                    All 18 steps completed
                  </h2>
                  <p className="text-sm text-white/80 mt-0.5">
                    Your property and tenant screening checklist is ready. You can download a PDF copy for your records.
                  </p>
                </div>
              </div>
            </div>
          )}
        </header>

        {/* Four Checklist Sections */}
        <div className="space-y-6">
          {CHECKLIST_SECTIONS.map((section) => {
            const sectionCompleted = section.items.filter(
              (item) => Boolean(checkedIds[item.id])
            ).length;
            const displayTitle = SECTION_DISPLAY_TITLES[section.id] || section.title;

            return (
              <section
                key={section.id}
                id={section.id}
                className="bg-white rounded-2xl border border-[#E6E4DD] shadow-[0_1px_3px_rgba(0,0,0,0.03)] overflow-hidden print-shadow-none print-break-inside-avoid"
              >
                {/* Section Header */}
                <div className="px-6 py-5 border-b border-[#EFECE6] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#1B4332]">
                        {section.partLabel}
                      </span>
                      <span className="text-[#D5D2C8]">•</span>
                      <h2 className="text-lg font-semibold tracking-tight text-[#141513]">
                        {displayTitle}
                      </h2>
                    </div>
                    {section.subtitle && (
                      <p className="mt-1.5 text-sm text-[#5C5E58] leading-relaxed">
                        {section.subtitle}
                      </p>
                    )}
                  </div>

                  <span className="text-xs font-medium text-[#5C5E58] bg-[#FAF9F6] border border-[#E6E4DD] rounded-full px-3 py-1 self-start sm:self-center shrink-0">
                    {sectionCompleted} / {section.items.length}
                  </span>
                </div>

                {/* Section Items */}
                {section.type === 'questions' ? (
                  <div className="p-4 sm:p-5 space-y-2.5">
                    {section.items.map((item) => {
                      const isChecked = Boolean(checkedIds[item.id]);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          className={`w-full text-left rounded-xl border p-4 transition-all duration-200 flex items-start gap-3.5 cursor-pointer active:scale-[0.995] ${
                            isChecked
                              ? 'bg-[#1B4332]/[0.04] border-[#1B4332]/25'
                              : 'bg-white border-[#EFECE6] hover:border-[#D5D2C8] hover:bg-[#FAF9F6]'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-lg text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 ${
                              isChecked
                                ? 'bg-[#1B4332] text-white animate-check-pop'
                                : 'bg-[#F4F3EE] text-[#3F413D]'
                            }`}
                          >
                            {isChecked ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : item.number}
                          </span>
                          <span
                            className={`text-sm sm:text-[15px] leading-relaxed flex-1 transition-colors ${
                              isChecked ? 'text-[#1B4332] font-medium' : 'text-[#2C2D2A]'
                            }`}
                          >
                            {item.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="divide-y divide-[#EFECE6]">
                    {section.items.map((item) => {
                      const isChecked = Boolean(checkedIds[item.id]);
                      return (
                        <label
                          key={item.id}
                          className={`flex items-start gap-4 px-6 py-4.5 cursor-pointer transition-colors duration-150 select-none ${
                            isChecked
                              ? 'bg-[#1B4332]/[0.035] hover:bg-[#1B4332]/[0.055]'
                              : 'hover:bg-[#FAF9F6]'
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
                              className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all duration-200 ${
                                isChecked
                                  ? 'bg-[#1B4332] border-[#1B4332] text-white animate-check-pop'
                                  : 'bg-white border-[#D5D2C8] hover:border-[#1B4332]/60'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.75]" />}
                            </div>
                          </div>

                          <div className="text-sm sm:text-[15px] leading-relaxed flex-1">
                            {item.title && (
                              <span
                                className={`font-semibold mr-1.5 transition-colors ${
                                  isChecked ? 'text-[#1B4332]' : 'text-[#141513]'
                                }`}
                              >
                                {item.title}:
                              </span>
                            )}
                            <span
                              className={`transition-colors ${
                                isChecked ? 'text-[#2D4F3E]' : 'text-[#4A4C47]'
                              }`}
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
        <aside className="rounded-xl border border-[#E6E4DD] bg-white/70 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#5C5E58]">
          <ShieldCheck className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-medium text-[#2C2D2A]">Compliance Notice:</span>{' '}
            Landlords and property managers must apply screening criteria consistently to
            every applicant and verify compliance with applicable federal, state, and local
            housing laws.
          </p>
        </aside>
      </main>

      {/* Discreet Footer */}
      <footer className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 border-t border-[#E6E4DD] text-center sm:text-left">
        <p className="text-xs text-[#7A7C75]">
          Prepared for Vikram Chopra <span className="mx-1.5 text-[#D5D2C8]">|</span> Exit9to5
        </p>
      </footer>

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div
          className="fixed inset-0 z-50 bg-[#141513]/35 backdrop-blur-[2px] flex items-center justify-center p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
        >
          <div className="bg-white rounded-2xl border border-[#E6E4DD] shadow-xl max-w-sm w-full p-6 space-y-4">
            <h3 id="reset-modal-title" className="text-base font-semibold text-[#141513]">
              Reset checklist progress?
            </h3>
            <p className="text-sm text-[#5C5E58] leading-relaxed">
              This will clear all checked items and reset your progress to 0%.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2 text-xs font-medium text-[#3F413D] bg-white border border-[#E6E4DD] rounded-xl hover:bg-[#FAF9F6] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 text-xs font-medium text-white bg-[#B91C1C] rounded-xl hover:bg-[#991B1B] transition-colors cursor-pointer"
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
