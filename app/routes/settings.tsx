import { useState, useEffect } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/settings";
import { useApp } from "../context/AppContext";
import type { UserProfile } from "../context/AppContext";
import { useToast } from "../context/ToastContext";
import { Header } from "../components/Header";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Settings - Rick & Morty Explorer" },
    { name: "description", content: "Customize your Rick and Morty Explorer experience" },
  ];
}

export default function Settings() {
  const { profile, updateProfile, resetProfile } = useApp();
  const { showToast } = useToast();
  const [formData, setFormData] = useState<UserProfile>(profile);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  /**
   * Check if form data differs from saved profile
   */
  const hasChanges = JSON.stringify(formData) !== JSON.stringify(profile);

  /**
   * Handles input field changes
   */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    
    // Fields that should be stored as numbers
    const numericFields = ["itemsPerPage", "itemsPerRow"];
    
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (type === "number" || numericFields.includes(name)) {
      setFormData((prev) => ({ ...prev, [name]: parseInt(value, 10) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  /**
   * Handles form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    showToast("Settings saved successfully!", "success");
  };

  /**
   * Handles reset to defaults
   */
  const handleReset = () => {
    resetProfile();
    showToast("Settings reset to defaults!", "info");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h2 className="text-4xl font-black uppercase tracking-tight text-[var(--color-text-primary)] mb-2">
              Settings
            </h2>
            <p className="text-[var(--color-text-secondary)] font-medium">
              Customize your interdimensional exploration experience
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Section */}
            <section className="neu-panel rounded-none p-6">
              <h3 className="text-lg font-black uppercase tracking-wide text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
                <span className="text-xl">👤</span>
                Profile Information
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="username"
                    className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2"
                  >
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-[var(--color-surface-light)] border-[3px] border-[var(--color-ink)] rounded-none text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] font-medium"
                  />
                  <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                    This name will appear in the header and on the Explore page
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-[var(--color-surface-light)] border-[3px] border-[var(--color-ink)] rounded-none text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] font-medium"
                  />
                </div>

                <div>
                  <label
                    htmlFor="favoriteCharacter"
                    className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2"
                  >
                    Favorite Character
                  </label>
                  <input
                    type="text"
                    id="favoriteCharacter"
                    name="favoriteCharacter"
                    value={formData.favoriteCharacter}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-[var(--color-surface-light)] border-[3px] border-[var(--color-ink)] rounded-none text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] font-medium"
                  />
                </div>
              </div>
            </section>

            {/* Preferences Section */}
            <section className="neu-panel rounded-none p-6">
              <h3 className="text-lg font-black uppercase tracking-wide text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
                <span className="text-xl">⚙️</span>
                Preferences
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="theme"
                    className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2"
                  >
                    Theme
                  </label>
                  <select
                    id="theme"
                    name="theme"
                    value={formData.theme}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-[var(--color-surface-light)] border-[3px] border-[var(--color-ink)] rounded-none text-[var(--color-text-primary)] font-medium cursor-pointer"
                  >
                    <option value="dark">Dark Mode</option>
                    <option value="light">Light Mode</option>
                    <option value="portal">Portal Green</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="itemsPerPage"
                    className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2"
                  >
                    Items Per Page
                  </label>
                  <select
                    id="itemsPerPage"
                    name="itemsPerPage"
                    value={formData.itemsPerPage}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-[var(--color-surface-light)] border-[3px] border-[var(--color-ink)] rounded-none text-[var(--color-text-primary)] font-medium cursor-pointer"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                    <option value={20}>20</option>
                  </select>
                  <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                    Controls how many characters are displayed on the Explore page
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="itemsPerRow"
                    className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2"
                  >
                    Items Per Row
                  </label>
                  <select
                    id="itemsPerRow"
                    name="itemsPerRow"
                    value={formData.itemsPerRow}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-[var(--color-surface-light)] border-[3px] border-[var(--color-ink)] rounded-none text-[var(--color-text-primary)] font-medium cursor-pointer"
                  >
                    <option value={1}>1 column</option>
                    <option value={2}>2 columns</option>
                    <option value={3}>3 columns</option>
                  </select>
                  <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                    Controls the grid layout on the Explore page
                  </p>
                </div>
              </div>
            </section>

            {/* Toggle Options */}
            <section className="neu-panel rounded-none p-6">
              <h3 className="text-lg font-black uppercase tracking-wide text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
                <span className="text-xl">🔔</span>
                Options
              </h3>
              
              <div className="space-y-4">
                <label className="flex items-center justify-between cursor-pointer group">
                  <div>
                    <span className="text-[var(--color-text-primary)] group-hover:text-[var(--color-portal)] transition-colors">
                      Show Dead Characters
                    </span>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      Include deceased characters in the Explore page
                    </p>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      name="showDeadCharacters"
                      checked={formData.showDeadCharacters}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-[var(--color-surface-light)] border-[3px] border-[var(--color-ink)] rounded-none peer-checked:bg-[var(--color-portal)] transition-colors" />
                    <div className="absolute left-[3px] top-[3px] w-[14px] h-[14px] bg-[var(--color-ink)] rounded-none peer-checked:translate-x-5 transition-transform" />
                  </div>
                </label>

                <label className="flex items-center justify-between cursor-pointer group">
                  <div>
                    <span className="text-[var(--color-text-primary)] group-hover:text-[var(--color-portal)] transition-colors">
                      Notifications
                    </span>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      Receive alerts about new dimensions discovered
                    </p>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      name="notifications"
                      checked={formData.notifications}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-[var(--color-surface-light)] border-[3px] border-[var(--color-ink)] rounded-none peer-checked:bg-[var(--color-portal)] transition-colors" />
                    <div className="absolute left-[3px] top-[3px] w-[14px] h-[14px] bg-[var(--color-ink)] rounded-none peer-checked:translate-x-5 transition-transform" />
                  </div>
                </label>
              </div>
            </section>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                disabled={!hasChanges}
                className={`flex-1 px-6 py-3 font-black uppercase tracking-wide rounded-none transition-colors flex items-center justify-center gap-2 ${
                  hasChanges
                    ? "btn-glow bg-[var(--color-portal)] text-[var(--color-midnight)]"
                    : "border-[3px] border-[var(--color-ink)] bg-[var(--color-surface-light)] text-[var(--color-text-secondary)] cursor-not-allowed"
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Save Changes
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 px-6 py-3 btn-glow bg-[var(--color-surface-light)] hover:bg-[var(--color-error)] text-[var(--color-text-primary)] hover:text-white font-black uppercase tracking-wide rounded-none transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Reset to Defaults
              </button>
            </div>
          </form>

          {/* Profile Preview */}
          <section className="mt-8 neu-panel rounded-none p-6">
            <h3 className="text-lg font-black uppercase tracking-wide text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
              <span className="text-xl">📋</span>
              Current Profile Preview
            </h3>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-none bg-[var(--color-accent)] border-[3px] border-[var(--color-ink)] shadow-[4px_4px_0_0_var(--color-ink)] flex items-center justify-center text-2xl font-black text-[var(--color-midnight)]">
                {profile.username.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-[var(--color-text-primary)]">
                  {profile.username}
                </h4>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {profile.email}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="px-2 py-1 bg-[var(--color-surface-light)] text-[var(--color-text-primary)] text-xs font-bold rounded-none border-[2px] border-[var(--color-ink)]">
                    ❤️ {profile.favoriteCharacter}
                  </span>
                  <span className="px-2 py-1 bg-[var(--color-accent-light)] text-[var(--color-text-primary)] text-xs font-bold rounded-none border-[2px] border-[var(--color-ink)]">
                    🎨 {profile.theme} theme
                  </span>
                  <span className="px-2 py-1 bg-[var(--color-surface-light)] text-[var(--color-text-secondary)] text-xs font-bold rounded-none border-[2px] border-[var(--color-ink)]">
                    📄 {profile.itemsPerPage} per page
                  </span>
                  <span className="px-2 py-1 bg-[var(--color-surface-light)] text-[var(--color-text-secondary)] text-xs font-bold rounded-none border-[2px] border-[var(--color-ink)]">
                    📊 {profile.itemsPerRow} per row
                  </span>
                  <span className={`px-2 py-1 text-xs font-bold rounded-none border-[2px] border-[var(--color-ink)] ${profile.showDeadCharacters ? 'bg-[var(--color-success)] text-[var(--color-ink)]' : 'bg-[var(--color-error)] text-white'}`}>
                    {profile.showDeadCharacters ? '👀 Showing dead' : '🙈 Hiding dead'}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t-[3px] border-[var(--color-ink)] py-6">
        <div className="container mx-auto px-6 text-center text-sm text-[var(--color-text-secondary)]">
          <p>
            Data provided by{" "}
            <a
              href="https://rickandmortyapi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-portal)] hover:text-[var(--color-accent-light)] transition-colors"
            >
              Rick and Morty API
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

//Include for buggr 