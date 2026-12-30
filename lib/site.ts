export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

/** The editor has no login when it saves to local files, so it must never run on a public server that way. */
export const editorEnabled =
  process.env.NODE_ENV === 'development' || Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO);
