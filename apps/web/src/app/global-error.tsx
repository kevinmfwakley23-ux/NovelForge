'use client';

export default function GlobalError({ reset }: { reset: () => void }) {
  return <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#211d1a', color: '#fff8f0', textAlign: 'center', padding: 24 }}><div><p style={{ letterSpacing: 3, fontSize: 10 }}>AUTHOR&apos;S FORGE</p><h1 style={{ fontFamily: 'Georgia, serif', fontSize: 38 }}>The Forge hit a snag.</h1><p style={{ color: '#bdb3aa', marginBottom: 20 }}>Your work is safe. Try opening the workspace again.</p><button onClick={reset} style={{ border: 0, padding: '11px 18px', borderRadius: 6, background: '#a65d38', color: 'white', fontWeight: 700 }}>Try again</button></div></main>;
}
