import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-stone-50 dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 mt-16 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">⚖️</span>
              <span className="font-semibold text-stone-800 dark:text-stone-100">Stress &amp; Metabolism Guide</span>
            </div>
            <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
              Understanding how chronic stress shapes your metabolism
            </p>
          </div>

          <div className="text-sm">
            <h3 className="font-semibold text-stone-700 dark:text-stone-300 mb-3">The Core Topics</h3>
            <ul className="space-y-2 text-stone-500 dark:text-stone-400">
              <li><Link href="/stress" className="hover:text-stone-800 dark:hover:text-stone-200 transition-colors">Stress &amp; HPA Axis</Link></li>
              <li><Link href="/metabolism" className="hover:text-stone-800 dark:hover:text-stone-200 transition-colors">Metabolism</Link></li>
              <li><Link href="/connection" className="hover:text-stone-800 dark:hover:text-stone-200 transition-colors">The Connection</Link></li>
              <li><Link href="/systems" className="hover:text-stone-800 dark:hover:text-stone-200 transition-colors">Body Systems</Link></li>
            </ul>
          </div>

          <div className="text-sm">
            <h3 className="font-semibold text-stone-700 dark:text-stone-300 mb-3">Guidance &amp; Sources</h3>
            <ul className="space-y-2 text-stone-500 dark:text-stone-400">
              <li><Link href="/assess" className="hover:text-stone-800 dark:hover:text-stone-200 transition-colors">How to assess</Link></li>
              <li><Link href="/what-helps" className="hover:text-stone-800 dark:hover:text-stone-200 transition-colors">What helps</Link></li>
              <li><Link href="/sources" className="hover:text-stone-800 dark:hover:text-stone-200 transition-colors">Sources</Link></li>
            </ul>
          </div>

          <div className="text-sm">
            <h3 className="font-semibold text-stone-700 dark:text-stone-300 mb-3">Disclaimer</h3>
            <p className="text-stone-500 dark:text-stone-400 leading-relaxed text-xs">
              This site provides educational information only. Lab marker context is for general awareness —
              always discuss testing and treatment with a licensed healthcare provider.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-stone-400 dark:text-stone-500">
            Evidence-based stress &amp; metabolism education. Not medical advice.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-stone-400 dark:text-stone-500">
            <Link href="/sources" className="hover:text-stone-600 dark:hover:text-stone-300 transition-colors">Sources &amp; Citations</Link>
            <Link href="/assess" className="hover:text-stone-600 dark:hover:text-stone-300 transition-colors">How to Assess</Link>
            <span className="text-stone-300 dark:text-stone-700 hidden sm:inline">·</span>
            <span>Built by{' '}
              <a
                href="https://www.linkedin.com/in/deepika-rudra-murthy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-500 dark:text-stone-400 hover:text-rose-700 dark:hover:text-rose-400 transition-colors underline underline-offset-2"
              >
                Deepika Rudra Murthy
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
