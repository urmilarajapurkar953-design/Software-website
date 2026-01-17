import React from "react";

const Documentation = () => {
  return (
    <div className="pt-28 pb-20 px-6 max-w-6xl mx-auto">

      {/* HERO */}
      <div className="text-center mb-20">
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-wide">
          VirtualR Documentation
        </h1>

        <p className="mt-6 text-neutral-400 max-w-3xl mx-auto">
          Everything you need to build immersive VR applications using
          powerful, intuitive developer tools.
        </p>
      </div>

      {/* GRID SECTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* CARD 1 */}
        <div className="p-8 rounded-xl border border-neutral-800
                        hover:border-orange-700 transition-all
                        hover:-translate-y-1 hover:shadow-lg
                        hover:shadow-orange-500/20">
          <h2 className="text-2xl mb-3">🚀 Getting Started</h2>
          <p className="text-neutral-400">
            Create an account, open the dashboard, and start building
            VR experiences instantly—no complex setup required.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="p-8 rounded-xl border border-neutral-800
                        hover:border-orange-700 transition-all
                        hover:-translate-y-1 hover:shadow-lg
                        hover:shadow-orange-500/20">
          <h2 className="text-2xl mb-3">🛠 Core Tools</h2>
          <ul className="text-neutral-400 list-disc list-inside space-y-1">
            <li>Visual VR Scene Builder</li>
            <li>Real-time Preview</li>
            <li>Reusable Components</li>
            <li>Cloud Project Storage</li>
          </ul>
        </div>

        {/* CARD 3 */}
        <div className="p-8 rounded-xl border border-neutral-800
                        hover:border-orange-700 transition-all
                        hover:-translate-y-1 hover:shadow-lg
                        hover:shadow-orange-500/20">
          <h2 className="text-2xl mb-3">📦 First Project</h2>
          <ol className="text-neutral-400 list-decimal list-inside space-y-1">
            <li>Login to your account</li>
            <li>Create a new VR project</li>
            <li>Design scenes visually</li>
            <li>Test in real time</li>
          </ol>
        </div>

        {/* CARD 4 */}
        <div className="p-8 rounded-xl border border-neutral-800
                        hover:border-orange-700 transition-all
                        hover:-translate-y-1 hover:shadow-lg
                        hover:shadow-orange-500/20">
          <h2 className="text-2xl mb-3">⚙ Best Practices</h2>
          <p className="text-neutral-400">
            Optimize assets, reuse components, and test frequently
            to ensure smooth VR performance.
          </p>
        </div>
      </div>

      {/* CODE BLOCK */}
      <div className="mt-20">
        <h2 className="text-3xl mb-6">Example Workflow</h2>

        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-sm font-mono text-neutral-300 overflow-x-auto">
          <pre>
{`1. Create account
2. Open dashboard
3. New VR Project
4. Build scene visually
5. Preview & Deploy`}
          </pre>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-24 text-center">
        <h3 className="text-3xl mb-4">Ready to build?</h3>
        <p className="text-neutral-400 mb-8">
          Start creating immersive VR experiences today.
        </p>

        <a
          href="/register"
          className="inline-block bg-linear-to-r from-orange-500 to-orange-800
                     px-8 py-4 rounded-lg text-lg
                     transition-all duration-200
                     hover:-translate-y-1 hover:shadow-xl
                     hover:shadow-orange-500/30"
        >
          Create Free Account
        </a>
      </div>

    </div>
  );
};

export default Documentation;
