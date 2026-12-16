import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';
import DecisionLoop from '../components/DecisionLoop';

export default function PublicDemoPage() {
  return (
    <>
      <Head>
        <title>Try the Decision Loop | HustleCodex</title>
        <meta name="description" content="Test the HustleCodex dual-agent Decision Loop with a synthetic demo context. No account required." />
        <meta name="robots" content="index,follow" />
      </Head>
      <div className="min-h-screen bg-hustlex-darker text-white">
        <header className="glass border-b border-white/10">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
            <Link href="/" className="flex items-center gap-3" aria-label="HustleCodex home">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-hustlex-cyan to-hustlex-purple"><Sparkles size={20} /></span>
              <span className="text-xl font-bold">HustleCodex</span>
            </Link>
            <Link href="/" className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm text-gray-300 transition hover:bg-white/10 hover:text-white">
              <ArrowLeft size={16} /> Home
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8">
          <div className="mx-auto mb-6 max-w-3xl rounded-xl border border-hustlex-cyan/20 bg-hustlex-cyan/5 p-4 text-sm text-gray-300">
            <strong className="text-hustlex-cyan">Live product demo.</strong>{' '}
            No account or personal data required. Submissions use a synthetic demo profile and are not saved to a user account or memory store. AI responses use the configured agent provider; without an API key, built-in demonstration responses are returned.
          </div>
          <DecisionLoop userId="hustlecodex-public-demo" />
        </main>
      </div>
    </>
  );
}
