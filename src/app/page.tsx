"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-800">
      {/* Navbar */}
      <header className="bg-blue-700 text-white py-4 shadow-md">
        <nav className="max-w-6xl mx-auto flex justify-between items-center px-6">
          <h1 className="text-2xl font-bold">Shahid English Academy</h1>
          <ul className="flex gap-6 text-sm md:text-base">
            <li>
              <Link href="#" className="hover:text-gray-200 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="#lessons" className="hover:text-gray-200 transition">
                Lessons
              </Link>
            </li>
            <li>
              <Link href="#contact" className="hover:text-gray-200 transition">
                Contact
              </Link>
            </li>
            <li>
              <Link href="#about" className="hover:text-gray-200 transition">
                About
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-32 px-6">
        <h2 className="text-5xl md:text-6xl font-extrabold text-blue-700 mb-6">
          Welcome to Shahid English Academy
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mb-8">
          Learn English grammar, writing, and vocabulary with clarity and
          confidence. Join Shahid to master your communication skills easily.
        </p>
        <Link
          href="#learn-more"
          className="bg-blue-700 text-white font-semibold px-8 py-3 rounded-full shadow-md hover:bg-blue-800 transition"
        >
          Start Learning
        </Link>
      </section>

      {/* Features Section */}
      <section
        id="learn-more"
        className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-3 gap-10"
      >
        <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-1 transition">
          <h3 className="text-2xl font-bold mb-4 text-blue-600">
            Grammar Lessons
          </h3>
          <p>
            Step-by-step grammar lessons that make complex English rules easy to
            understand. Perfect for beginners and advanced learners.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-1 transition">
          <h3 className="text-2xl font-bold mb-4 text-blue-600">
            Writing Practice
          </h3>
          <p>
            Learn to express your ideas clearly. Practice writing exercises to
            improve fluency, accuracy, and confidence.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-1 transition">
          <h3 className="text-2xl font-bold mb-4 text-blue-600">
            Vocabulary Builder
          </h3>
          <p>
            Expand your vocabulary with fun challenges and daily word-learning
            activities designed by Shahid Academy.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-blue-700 text-white py-8 text-center flex flex-col gap-2"
      >
        <p className="font-semibold">© {new Date().getFullYear()} Shahid English Academy</p>
        <p className="text-sm">
          Designed with ❤️ by Shahid. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
