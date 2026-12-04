import React, { useState, useMemo } from "react";
import { INTERNSHIPS, COMPANIES, type Navigate, type Internship } from "../data/index";
import { getSavedUser } from "../api/client";
import { CompanyLogo } from "../components/common/CompanyLogos";
import { StudentAvatar } from "../components/common/StudentAvatars";

interface Props {
  navigate: Navigate;
  loggedIn?: boolean;
}

const POPULAR_CATEGORIES = [
  "Engineering",
  "Design",
  "Marketing",
  "Finance",
  "Data & AI",
  "Operations",
];

const STEPS = [
  {
    num: "01",
    title: "Create your profile",
    desc: "Build a verified profile highlighting your university, skills, and standardized PDF resume.",
  },
  {
    num: "02",
    title: "Discover opportunities",
    desc: "Filter verified paid internships with transparent stipends, modes, and active deadlines.",
  },
  {
    num: "03",
    title: "Apply in one click",
    desc: "Submit directly into hiring managers' pipelines and track every status update in real time.",
  },
  {
    num: "04",
    title: "Land your internship",
    desc: "Interview with confidence using peer-reviewed company and interview insights.",
  },
];

const REVIEWS = [
  {
    name: "Tahmina Akter",
    university: "BUET, CSE 3rd Year",
    text: "InternPrangon made it painless to find a paid remote internship. I applied to 4 verified companies and received 3 interviews within 5 days.",
    badge: "Explorer",
    points: "240 pts",
  },
  {
    name: "Rakib Hasan",
    university: "Dhaka University, BBA 4th Year",
    text: "Navigating real corporate openings used to be guesswork. Verified stipend ranges and anonymous workplace reviews gave me clarity before interviewing.",
    badge: "Insider",
    points: "480 pts",
  },
  {
    name: "Nusrat Jahan",
    university: "North South University, CS",
    text: "Writing authentic company and interview reviews leveled up my contributor tier and helped juniors know what to expect.",
    badge: "Veteran",
    points: "820 pts",
  },
];

const BADGES = [
  {
    tier: "Newbie",
    points: "0–99 pts",
    desc: "Complete your profile and explore verified opportunities.",
  },
  {
    tier: "Explorer",
    points: "100–299 pts",
    desc: "Actively contributing reviews and tracking applications.",
  },
  {
    tier: "Insider",
    points: "300–599 pts",
    desc: "Trusted community voice sharing transparent stipend insights.",
  },
  {
    tier: "Veteran",
    points: "600–999 pts",
    desc: "Experienced mentor unlocking recruiter spotlight placement.",
  },
  {
    tier: "Elite",
    points: "1000+ pts",
    desc: "Leaderboard contributor recognized by premier hiring partners nationwide.",
    featured: true,
  },
];

const SAVED_STORAGE_KEY = "ip_home_saved_ids";

function readInitialSavedIds(): number[] {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((id) => typeof id === "number");
    }
  } catch {
    // Ignore storage read errors
  }
  return [1, 4];
}

export default function HomePage({ navigate, loggedIn }: Props) {
  const isAuth = loggedIn ?? Boolean(getSavedUser());
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [savedIds, setSavedIds] = useState<number[]>(readInitialSavedIds);

  const featuredOpportunities = useMemo<Internship[]>(() => {
    const featured = INTERNSHIPS.filter((item) => item.featured);
    return (featured.length >= 6 ? featured : INTERNSHIPS).slice(0, 6);
  }, []);

  const verifiedPartners = useMemo(
    () => COMPANIES.filter((c) => c.verified).slice(0, 6),
    []
  );

  const toggleSave = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuth) {
      navigate("login");
      return;
    }
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const term = searchQuery.trim();
    const effectiveSearch = term || (locationFilter !== "All" ? locationFilter : "");
    navigate("internships", {
      search: effectiveSearch,
      mode: locationFilter !== "All" ? locationFilter : undefined,
    });
  };

  const handleCardKeyDown = (id: number, e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigate("internship-detail", { id });
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] text-[#0F172A] font-sans selection:bg-[#4F46E5] selection:text-white">
      {/* ── 1. HERO & SEARCH ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 md:pt-28 md:pb-24">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Main Editorial Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[76px] font-extrabold tracking-[-0.035em] text-[#0F172A] leading-[1.04] mb-6 text-balance">
            Smart choices.{" "}
            <span className="font-display italic font-semibold tracking-[-0.02em] text-[#EA580C] underline decoration-orange-200 decoration-2 underline-offset-8">
              First steps.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl font-normal leading-relaxed mb-10">
            Bangladesh&apos;s transparent internship platform. Discover verified, paid opportunities with real stipend data and peer company reviews.
          </p>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="w-full max-w-3xl bg-white rounded-2xl md:rounded-full border border-slate-200 p-2 shadow-[0_10px_32px_rgba(79,70,229,0.07)] focus-within:border-[#4F46E5] focus-within:shadow-[0_14px_38px_rgba(79,70,229,0.12)] transition-all flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
          >
            {/* Input 1: Roles, Companies, Skills */}
            <div className="flex items-center gap-3 px-4 py-2.5 flex-1 min-w-0">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[#4F46E5] shrink-0"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                aria-label="Search roles, companies, or skills"
                placeholder="Search roles, companies, skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm sm:text-base font-medium text-[#0F172A] placeholder:text-slate-400 outline-none bg-transparent"
              />
            </div>

            {/* Vertical Divider */}
            <div className="hidden sm:block w-px h-7 bg-slate-200 mx-1 shrink-0" aria-hidden="true" />

            {/* Input 2: Work Mode */}
            <div className="flex items-center gap-2 px-3 py-2 shrink-0 border-t sm:border-t-0 border-slate-100">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[#F97316] shrink-0"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <select
                aria-label="Filter by location or work mode"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="bg-transparent text-sm font-semibold text-slate-800 outline-none cursor-pointer pr-2"
              >
                <option value="All">All Locations</option>
                <option value="Remote">Remote Only</option>
                <option value="On-site">On-site (Dhaka)</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold px-7 py-3 rounded-xl md:rounded-full transition-colors active:scale-[0.98] shrink-0 text-sm sm:text-base cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Search</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </form>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-7">
            <span className="text-xs font-medium text-slate-500 mr-1">Popular:</span>
            {POPULAR_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => navigate("internships", { category })}
                className="px-3.5 py-1.5 rounded-full bg-white hover:bg-indigo-50/70 border border-slate-200 hover:border-indigo-400 text-xs font-medium text-slate-700 hover:text-indigo-700 transition-colors cursor-pointer"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. VERIFIED HIRING PARTNERS STRIP ── */}
      <section className="border-y border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-xs font-semibold text-slate-500 shrink-0">
              Hiring from verified employers
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 flex-1 md:max-w-4xl">
              {verifiedPartners.map((company) => (
                <button
                  key={company.id}
                  type="button"
                  onClick={() => navigate("company-detail", { id: company.id, slug: company.slug })}
                  className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 transition-colors text-left cursor-pointer group"
                >
                  <CompanyLogo name={company.name} size={28} className="rounded-md" />
                  <span className="text-xs font-semibold text-slate-700 group-hover:text-[#4F46E5] truncate transition-colors">
                    {company.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. FEATURED OPPORTUNITIES (3x2 Grid) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Featured opportunities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl">
              Verified roles with transparent stipends, clear durations, and active application deadlines.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("internships")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA] border-b border-[#4F46E5] pb-0.5 cursor-pointer group shrink-0 self-start sm:self-auto transition-colors"
          >
            <span>View all opportunities</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredOpportunities.map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <article
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => navigate("internship-detail", { id: item.id })}
                onKeyDown={(e) => handleCardKeyDown(item.id, e)}
                className="group bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between transition-all duration-150 hover:border-[#4F46E5] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(79,70,229,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] cursor-pointer"
              >
                <div>
                  {/* Card Top: Logo + Mode & Save */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <CompanyLogo name={item.company} size={44} className="rounded-lg" />
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100 text-[11px] font-semibold">
                        {item.type}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => toggleSave(item.id, e)}
                        aria-pressed={isSaved}
                        aria-label={isSaved ? `Remove ${item.role} from saved` : `Save ${item.role}`}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer border ${
                          isSaved
                            ? "bg-[#4F46E5] border-[#4F46E5] text-white"
                            : "bg-white hover:bg-slate-50 border-slate-200 text-slate-400 hover:text-indigo-600"
                        }`}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill={isSaved ? "currentColor" : "none"}
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Role & Company */}
                  <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors leading-snug line-clamp-2 min-h-[3rem]">
                    {item.role}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-sm font-medium text-slate-700">{item.company}</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[#4F46E5] shrink-0"
                      aria-label="Verified company"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>

                  {/* Duration & Deadline */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-4 text-xs text-slate-500 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      {item.daysLeft}d left
                    </span>
                  </div>

                  {/* Skill Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {item.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium bg-slate-50 border border-slate-200/80 text-slate-700 px-2.5 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer: Stipend & Action */}
                <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0F172A] tabular-nums">
                    {item.stipend || (item.paid ? "Paid" : "Unpaid")}
                  </span>
                  <span className="text-xs font-semibold text-[#4F46E5] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                    Apply now
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── 4. HOW INTERNPRANGON WORKS ── */}
      <section className="bg-white border-y border-slate-200 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              How InternPrangon works
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Four straightforward steps from building your profile to your first day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="border-t-2 border-[#4F46E5] pt-5 flex flex-col items-start"
              >
                <span className="text-xs font-bold text-[#4F46E5] tabular-nums mb-3">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-[#0F172A] mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. STUDENT VOICES & CONTRIBUTOR SYSTEM ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Trusted by students across Bangladesh
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Real feedback from community members who landed verified roles and shared transparent reviews.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
          {REVIEWS.map((rev) => (
            <div
              key={rev.name}
              className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between gap-6"
            >
              <p className="text-sm text-slate-700 leading-relaxed">
                &ldquo;{rev.text}&rdquo;
              </p>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-3 min-w-0">
                  <StudentAvatar name={rev.name} size={38} />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0F172A] truncate">{rev.name}</p>
                    <p className="text-xs text-slate-500 truncate">{rev.university}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded bg-orange-50 text-[#EA580C] border border-orange-100">
                    {rev.badge}
                  </span>
                  <p className="text-[11px] font-medium text-slate-500 tabular-nums mt-0.5">
                    {rev.points}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contributor Badge System (Open Split Layout — No Nested Cards) */}
        <div className="border-t border-slate-200 pt-16 grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-start">
          <div className="max-w-lg">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-[1.15]">
              Earn your badge.
              <br />
              <span className="font-display italic font-semibold text-[#EA580C]">
                Build your reputation.
              </span>
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-4">
              InternPrangon rewards students who give back. Submit verified company ratings, share interview experiences, and help peers avoid guesswork.
            </p>
            <p className="text-xs sm:text-sm text-slate-500 mt-2.5">
              Higher contributor tiers unlock recruiter spotlight visibility and early access to newly verified listings.
            </p>

            <button
              type="button"
              onClick={() => navigate(isAuth ? "contributors" : "register")}
              className="mt-8 bg-[#EA580C] hover:bg-[#C2410C] text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm cursor-pointer inline-flex items-center gap-2"
            >
              <span>{isAuth ? "View contributor leaderboard" : "Start earning points"}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </button>
          </div>

          {/* Hairline-divided Badge Tiers List */}
          <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
            {BADGES.map((b) => (
              <div
                key={b.tier}
                className={`px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                  b.featured ? "bg-[#0F172A] text-white" : ""
                }`}
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <p className="text-sm font-bold">{b.tier}</p>
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        b.featured ? "text-[#FB923C]" : "text-[#4F46E5]"
                      }`}
                    >
                      {b.points}
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-1 leading-relaxed ${
                      b.featured ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. CLOSING CTA BANNER ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="rounded-2xl bg-[#0F172A] px-6 py-12 sm:p-16 text-center text-white">
          <div className="max-w-2xl mx-auto flex flex-col items-center">
            <h2 className="font-display italic text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-tight mb-4">
              Your first step starts here.
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mb-8 max-w-lg leading-relaxed">
              Step into paid, verified career opportunities with transparent stipends and real peer reviews across Bangladesh.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate("internships")}
                className="bg-[#EA580C] hover:bg-[#C2410C] text-white font-semibold px-7 py-3.5 rounded-lg transition-colors text-sm sm:text-base cursor-pointer"
              >
                Browse internships
              </button>
              <button
                type="button"
                onClick={() => navigate(isAuth ? "dashboard" : "register", isAuth ? undefined : { as: "company" })}
                className="bg-transparent hover:bg-white/10 text-white border border-slate-700 font-semibold px-6 py-3.5 rounded-lg transition-colors text-sm sm:text-base cursor-pointer"
              >
                {isAuth ? "Go to dashboard" : "For employers"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. FOOTER ── */}
      <footer className="bg-[#0F172A] text-slate-400 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {/* Brand column */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-1 mb-3">
                <span className="font-display italic text-white text-xl font-extrabold">
                  Intern
                </span>
                <span className="font-sans font-black text-[#F97316] text-xl">
                  Prangon
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] ml-0.5" aria-hidden="true" />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
                Smart choices for your first steps. Connecting ambitious students with verified employers across Bangladesh.
              </p>
            </div>

            {/* Platform links */}
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider mb-4">Platform</p>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <button type="button" onClick={() => navigate("internships")} className="hover:text-white transition-colors cursor-pointer">
                    Browse internships
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate("companies")} className="hover:text-white transition-colors cursor-pointer">
                    Company directory
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate("reviews")} className="hover:text-white transition-colors cursor-pointer">
                    Company reviews
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate("about")} className="hover:text-white transition-colors cursor-pointer">
                    About InternPrangon
                  </button>
                </li>
              </ul>
            </div>

            {/* For Students links */}
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider mb-4">For Students</p>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <button type="button" onClick={() => navigate(isAuth ? "profile" : "register", isAuth ? undefined : { as: "student" })} className="hover:text-white transition-colors cursor-pointer">
                    Create student profile
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate(isAuth ? "applications" : "login")} className="hover:text-white transition-colors cursor-pointer">
                    Track applications
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate(isAuth ? "contributors" : "login")} className="hover:text-white transition-colors cursor-pointer">
                    Contributor leaderboard
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate(isAuth ? "saved" : "login")} className="hover:text-white transition-colors cursor-pointer">
                    Saved opportunities
                  </button>
                </li>
              </ul>
            </div>

            {/* For Companies links */}
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider mb-4">For Companies</p>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <button type="button" onClick={() => navigate(isAuth ? "co-internships" : "register", isAuth ? undefined : { as: "company" })} className="hover:text-white transition-colors cursor-pointer">
                    Post an internship
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate(isAuth ? "co-verification" : "register", isAuth ? undefined : { as: "company" })} className="hover:text-white transition-colors cursor-pointer">
                    Employer verification
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate(isAuth ? "co-internships" : "login")} className="hover:text-white transition-colors cursor-pointer">
                    Manage listings
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate(isAuth ? "co-applicants" : "login")} className="hover:text-white transition-colors cursor-pointer">
                    Applicant pipeline
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>&copy; 2026 InternPrangon. All rights reserved. Built by students of BRACU.</p>
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => navigate("about")} className="hover:text-slate-300 transition-colors cursor-pointer">
                Privacy Policy
              </button>
              <span aria-hidden="true">&bull;</span>
              <button type="button" onClick={() => navigate("about")} className="hover:text-slate-300 transition-colors cursor-pointer">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
