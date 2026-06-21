import React from 'react';
import { Leaf, Globe, BookOpen } from 'lucide-react';

interface FooterProps {
  highContrast: boolean;
}

export default function Footer({ highContrast }: FooterProps) {
  return (
    <footer className={`mt-auto py-12 transition-colors ${
      highContrast 
        ? 'bg-black border-t-2 border-white text-white' 
        : 'bg-emerald-950 text-emerald-100 border-t border-emerald-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className={`p-1 rounded-lg ${highContrast ? 'border border-white bg-black' : 'bg-emerald-800'}`}>
                <Leaf className="h-5 w-5 text-emerald-400" />
              </div>
              <span className="text-lg font-bold font-display text-white">EcoSphere</span>
            </div>
            <p className={`text-sm leading-relaxed ${highContrast ? 'text-zinc-300' : 'text-emerald-200/70'}`}>
              Empowering global citizens to understand their carbon emissions and switch to simple, daily carbon-saving actions for a healthier planet.
            </p>
          </div>

          {/* Column 2: Resources */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Sustainability Resources</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a 
                  href="https://www.ipcc.ch/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`hover:underline flex items-center gap-1.5 ${highContrast ? 'text-zinc-300 hover:text-white' : 'text-emerald-200/80 hover:text-white'}`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  IPCC Reports
                </a>
              </li>
              <li>
                <a 
                  href="https://www.unep.org/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`hover:underline flex items-center gap-1.5 ${highContrast ? 'text-zinc-300 hover:text-white' : 'text-emerald-200/80 hover:text-white'}`}
                >
                  <Globe className="h-3.5 w-3.5" />
                  UN Environment Programme
                </a>
              </li>
              <li>
                <a 
                  href="https://www.wri.org/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`hover:underline flex items-center gap-1.5 ${highContrast ? 'text-zinc-300 hover:text-white' : 'text-emerald-200/80 hover:text-white'}`}
                >
                  <Globe className="h-3.5 w-3.5" />
                  World Resources Institute
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className={`cursor-not-allowed ${highContrast ? 'text-zinc-300' : 'text-emerald-200/80'}`}>Carbon Calculator</span>
              </li>
              <li>
                <span className={`cursor-not-allowed ${highContrast ? 'text-zinc-300' : 'text-emerald-200/80'}`}>Suggestions Engine</span>
              </li>
              <li>
                <span className={`cursor-not-allowed ${highContrast ? 'text-zinc-300' : 'text-emerald-200/80'}`}>Eco Challenges</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Subscribe to EcoNews</h4>
            <p className={`text-sm ${highContrast ? 'text-zinc-300' : 'text-emerald-200/70'}`}>
              Weekly climate tips and platform updates directly to your inbox.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex">
              <input
                type="email"
                placeholder="Enter email address"
                required
                className={`px-3 py-2 rounded-l-lg text-sm w-full focus:outline-none focus:ring-1 focus:ring-emerald-400 ${
                  highContrast 
                    ? 'bg-zinc-900 border border-white text-white placeholder-zinc-400' 
                    : 'bg-emerald-900/50 border border-emerald-800 text-white placeholder-emerald-400/75'
                }`}
                aria-label="Email Address for newsletter"
              />
              <button
                type="submit"
                className={`px-4 py-2 rounded-r-lg text-sm font-bold cursor-pointer transition-colors ${
                  highContrast 
                    ? 'border-y border-r border-white bg-white text-black hover:bg-zinc-200' 
                    : 'bg-emerald-500 hover:bg-emerald-600 text-white font-semibold'
                }`}
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className={`mt-12 pt-8 border-t flex flex-wrap items-center justify-between gap-4 text-xs ${
          highContrast ? 'border-white text-zinc-400' : 'border-emerald-900 text-emerald-300/60'
        }`}>
          <div>
            &copy; {new Date().getFullYear()} EcoSphere. All rights reserved. Made with love for the Earth.
          </div>
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
              </svg>
              Twitter
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" clipRule="evenodd"></path>
              </svg>
              GitHub
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
