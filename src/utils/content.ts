export function createExcerpt(body: string, maxLength: number = 120): string {
  const plainText = body
    .replace(/^---[\s\S]*?---/g, '')
    .replace(/#+\s/g, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/`(.*?)`/g, '$1')
    .replace(/\n+/g, ' ')
    .trim();

  if (plainText.length <= maxLength) {
    return plainText;
  }

  const truncated = plainText.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');

  return lastSpace > 0 ? truncated.substring(0, lastSpace) + '...' : truncated + '...';
}

export function slugifyCategory(category: string): string {
  return category.toLowerCase().replace(/\s+/g, '-');
}

/**
 * Formats a post date as "Nov 4, 2026". Dates come from YYYY-MM-DD frontmatter,
 * which parses to midnight UTC, so format in UTC to avoid shifting a day.
 */
export function formatPostDate(date: Date | string): string {
  const d = date instanceof Date ? date : new Date(date);
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(d);
}
