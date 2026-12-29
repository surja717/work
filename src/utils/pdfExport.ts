import { jsPDF } from 'jspdf';
import { CHECKLIST_SECTIONS, TOTAL_ITEMS } from '../data/checklistData';

export function exportChecklistToPdf(checkedIds: Record<string, boolean>) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const completedCount = Object.values(checkedIds).filter(Boolean).length;
  const percentage = Math.round((completedCount / TOTAL_ITEMS) * 100);

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  doc.text('Tenant Screening Checklist', margin, y);
  y += 18;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text('A practical checklist for landlords and property managers', margin, y);

  // Completion badge on right
  const statusText = `Completed: ${completedCount} / ${TOTAL_ITEMS} (${percentage}%)`;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(5, 150, 105);
  doc.text(statusText, pageWidth - margin, y - 10, { align: 'right' });

  y += 12;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, y, pageWidth - margin, y);
  y += 20;

  // Sections
  for (const section of CHECKLIST_SECTIONS) {
    ensureSpace(60);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text(`${section.partLabel}: ${section.title}`, margin, y);
    y += 15;

    if (section.subtitle) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9.5);
      doc.setTextColor(71, 85, 105);
      const subLines = doc.splitTextToSize(section.subtitle, contentWidth);
      doc.text(subLines, margin, y);
      y += subLines.length * 12 + 4;
    }

    for (const item of section.items) {
      const isChecked = Boolean(checkedIds[item.id]);
      const prefix =
        section.type === 'questions' && item.number
          ? `${item.number}. `
          : isChecked
          ? '[x] '
          : '[ ] ';

      const fullText = item.title ? `${item.title}: ${item.description}` : item.description;
      const lines = doc.splitTextToSize(`${prefix}${fullText}`, contentWidth - 10);

      ensureSpace(lines.length * 13 + 8);

      doc.setFont('helvetica', isChecked ? 'bold' : 'normal');
      doc.setFontSize(9.5);
      if (isChecked) {
        doc.setTextColor(5, 150, 105);
      } else {
        doc.setTextColor(30, 41, 59);
      }

      doc.text(lines, margin + 6, y);
      y += lines.length * 13 + 4;
    }

    y += 10;
  }

  // Compliance Notice
  ensureSpace(55);
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, y, pageWidth - margin, y);
  y += 14;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  const complianceText =
    'Compliance Notice: Landlords and property managers must apply screening criteria consistently to all applicants and verify compliance with applicable federal, state, and local Fair Housing laws.';
  const compLines = doc.splitTextToSize(complianceText, contentWidth);
  doc.text(compLines, margin, y);
  y += compLines.length * 11 + 10;

  // Footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(148, 163, 184);
  doc.text('Created for Vikram Chopra  •  Exit9to5', margin, y);

  doc.save('Tenant-Screening-Checklist.pdf');
}
