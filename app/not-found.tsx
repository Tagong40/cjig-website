import Link from 'next/link';

export default function NotFound() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', color: '#0B2D45', padding: '20vh 24px', maxWidth: 640, margin: '0 auto' }}>
      <title>Page not found | CJIG</title>
      <h1 style={{ fontSize: 40, margin: 0 }}>We can’t find that page</h1>
      <p style={{ fontSize: 18, lineHeight: 1.6 }}>It may have moved, or the address may be wrong.</p>
      <Link href="/" style={{ color: '#1463C4', fontSize: 18, fontWeight: 700 }}>Go to the home page</Link>
    </main>
  );
}
