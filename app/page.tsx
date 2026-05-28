import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 max-w-lg w-full p-8 text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">IELTS Academic Reading</h1>
        <p className="text-gray-500 text-sm mb-1">Cambridge IELTS 20 · Test 1</p>

        <div className="grid grid-cols-3 gap-4 my-6 text-center">
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-2xl font-bold text-blue-700">3</p>
            <p className="text-xs text-gray-500 mt-1">Passages</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-2xl font-bold text-blue-700">40</p>
            <p className="text-xs text-gray-500 mt-1">Questions</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-2xl font-bold text-blue-700">60</p>
            <p className="text-xs text-gray-500 mt-1">Minutes</p>
          </div>
        </div>

        <div className="text-left text-sm text-gray-600 mb-6 space-y-1.5 bg-blue-50 rounded-xl p-4">
          <p className="font-semibold text-blue-800 mb-2">Question types:</p>
          <p>✓ True / False / Not Given</p>
          <p>✓ Note completion (drag & drop)</p>
          <p>✓ Matching sections & people</p>
          <p>✓ Multiple choice</p>
          <p>✓ Sentence endings (drag & drop)</p>
        </div>

        <Link
          href="/test"
          className="block w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors text-sm"
        >
          Start Test
        </Link>
        <p className="text-xs text-gray-400 mt-3">Timer starts automatically when you open the test</p>
      </div>
    </main>
  );
}
