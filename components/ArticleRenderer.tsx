import React from 'react';
import Link from 'next/link';
import { CheckSquare, CheckCircle2 } from 'lucide-react';

function renderInlineFormatting(text: string): React.ReactNode[] {
  // Matches **bold** or [label](url)
  const tokenRegex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isInternal = href.startsWith('/');
      if (isInternal) {
        return (
          <Link
            key={idx}
            href={href}
            className="text-amber-700 font-semibold underline decoration-amber-400 underline-offset-2 hover:text-slate-900 hover:decoration-slate-900 transition-colors"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-700 font-semibold underline decoration-amber-400 underline-offset-2 hover:text-slate-900 transition-colors"
        >
          {label}
        </a>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function isTableSeparatorRow(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) return false;
  const cells = trimmed
    .slice(1, -1)
    .split('|')
    .map((c) => c.trim());
  return cells.every((c) => /^:?-{3,}:?$/.test(c));
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .slice(1, -1)
    .split('|')
    .map((c) => c.trim());
}

export default function ArticleRenderer({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i++;
      continue;
    }

    // Markdown Table
    if (line.startsWith('|') && line.endsWith('|') && i + 1 < lines.length && isTableSeparatorRow(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2; // Skip header and separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }

      blocks.push(
        <div
          key={`table-${i}`}
          className="my-7 overflow-x-auto rounded-xl border border-slate-200 shadow-xs bg-white"
        >
          <table className="min-w-[640px] w-full border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-slate-900 text-white">
              <tr>
                {headers.map((header, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-4 py-3.5 font-bold uppercase tracking-wider text-[11px] font-mono border-r border-slate-800 last:border-r-0"
                  >
                    {renderInlineFormatting(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3.5 leading-relaxed align-top border-r border-slate-100 last:border-r-0 ${
                        cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-700'
                      }`}
                    >
                      {renderInlineFormatting(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // H2 Heading
    if (line.startsWith('## ')) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight pt-8 pb-2.5 border-b border-slate-200 leading-snug"
        >
          {line.slice(3)}
        </h2>
      );
      i++;
      continue;
    }

    // H3 Heading
    if (line.startsWith('### ')) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="text-base sm:text-lg font-extrabold text-slate-900 pt-5 pb-1 leading-snug"
        >
          {line.slice(4)}
        </h3>
      );
      i++;
      continue;
    }

    // Checklist (- [ ] ...)
    if (line.startsWith('- [ ] ') || line.startsWith('- [x] ')) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].trim().startsWith('- [ ] ') || lines[i].trim().startsWith('- [x] '))) {
        items.push(lines[i].trim().slice(6));
        i++;
      }
      blocks.push(
        <ul
          key={`chk-${i}`}
          className="my-5 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3"
        >
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-slate-800 leading-relaxed">
              <CheckSquare className="h-4.5 w-4.5 text-amber-600 shrink-0 mt-0.5" />
              <span>{renderInlineFormatting(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Unordered Bullet List (- or *)
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('* '))) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-4 space-y-2.5 pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 leading-relaxed">
              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-1" />
              <span>{renderInlineFormatting(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered List (1. , 2. , etc.)
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="my-4 space-y-3 pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 font-mono text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span>{renderInlineFormatting(item)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular Paragraph
    blocks.push(
      <p key={`p-${i}`} className="text-sm sm:text-base text-slate-700 leading-relaxed">
        {renderInlineFormatting(line)}
      </p>
    );
    i++;
  }

  return <div className="space-y-4 font-sans">{blocks}</div>;
}
