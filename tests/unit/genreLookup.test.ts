import { afterEach, describe, expect, it, vi } from 'vitest';
import { lookupGenre } from '../../scripts/lib/genre.mjs';

const book = { title: 'Some Book', author: 'Some Author' };

function mockFetch(response: Response) {
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('lookupGenre', () => {
  it('throws when Claude rejects the request instead of falling back', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key');
    const fetchMock = mockFetch(new Response('{}', { status: 401 }));
    await expect(lookupGenre(book)).rejects.toThrow('Claude genre lookup failed (401)');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('returns the genre Claude picks', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key');
    mockFetch(Response.json({ content: [{ text: 'History' }] }));
    expect(await lookupGenre(book)).toBe('History');
  });

  it('returns null, without failing, when Claude does not recognize the book', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key');
    mockFetch(Response.json({ content: [{ text: 'None' }] }));
    expect(await lookupGenre(book)).toBeNull();
  });

  it('uses the Open Library fallback when no key is set', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', '');
    mockFetch(Response.json({ docs: [{ subject: ['Biography'] }] }));
    expect(await lookupGenre(book)).toBe('Biography');
  });
});
