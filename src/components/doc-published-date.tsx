import React from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';

function parseDateFromSource(source?: string): Date | null {
  if (!source) return null;
  // source costuma vir tipo: '@site/videos/serie-x/2025-08-25-meu-video.mdx'
  const m = source.match(/(\d{4})-(\d{2})-(\d{2})-/);
  if (!m) return null;
  const [_, y, mo, d] = m;
  const iso = `${y}-${mo}-${d}T00:00:00-03:00`; // pt-BR (America/Sao_Paulo)
  const dt = new Date(iso);
  return isNaN(+dt) ? null : dt;
}

export default function DocPublishDate({
  label = 'Publicado em',
  locale = 'pt-BR',
  dateStyle = 'long',
}: {
  label?: string;
  locale?: string;
  dateStyle?: 'full' | 'long' | 'medium' | 'short';
}) {
  const {metadata, frontMatter} = useDoc() as any;
  // Se quiser, você pode colocar `date: 2025-08-25` no front matter.
  const fmDate: string | undefined = frontMatter?.date;
  const parsedFm = fmDate ? new Date(`${fmDate}T00:00:00-03:00`) : null;
  const date = parsedFm && !isNaN(+parsedFm) ? parsedFm : parseDateFromSource(metadata?.source);

  if (!date) return null;

  const formatted = new Intl.DateTimeFormat(locale, {dateStyle}).format(date);

  return (
    <div className="video-publish-date" role="note" aria-label={`${label} ${formatted}`}>
      <span className="video-publish-date__icon" aria-hidden>📅</span>
      <time dateTime={date.toISOString()}>
        <strong>{label}</strong> {formatted}
      </time>
    </div>
  );
}
