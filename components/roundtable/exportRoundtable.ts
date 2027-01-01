import type { RoundtableSession } from '../../domain/roundtable.js';
import { downloadFile, fileSlug } from '../../services/exportSession.js';
import { roundtableToMarkdown } from './markdown.js';

export async function exportRoundtable(r: RoundtableSession): Promise<void> {
  const { getSource } = await import('../../content/sources/index.js');
  const describe = (id: string) => {
    const s = getSource(id);
    return s ? `${s.title}, ${s.author}. ${s.url}` : id;
  };
  downloadFile(`${fileSlug(r.topic)}.md`, roundtableToMarkdown(r, describe), 'text/markdown');
}
