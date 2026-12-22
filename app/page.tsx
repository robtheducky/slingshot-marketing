'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import SlingshotLogo from '@/components/SlingshotLogo';

// /parent was retired in the app (slingshot-iep #1022); /iep shows the
// email sign-in to anyone signed out. track=iep attributes the sign-up.
const SIGNIN_URL = 'https://app.slingshotiep.com/iep?track=iep';


function TextMeForm({ className = '' }: { className?: string }) {
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!phone.trim()) return;
    setStatus('submitting');
    try {
      await fetch('/api/sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') {
    return (
      <p className="text-sm font-medium text-[#059669] shrink-0">
        Got it. Link on its way.
      </p>
    );
  }

  return (
    <div className={`flex flex-col gap-2 shrink-0 ${className}`}>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="tel"
          required
          value={phone}
          onChange={e => setPhone(e.target.value)}
          placeholder="Your phone number"
          className="rounded-lg border border-[#E2DCE8] bg-white text-[#2E2443] placeholder-[#B7AEC4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:border-[#6E6290] focus:ring-[#6E6290]/20 w-44"
        />
        <button
          type="submit"
          disabled={status === 'submitting' || !phone.trim()}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold bg-[#6E6290] text-white hover:bg-[#5E5480] disabled:opacity-50 transition-colors whitespace-nowrap"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="1.5" width="10" height="17" rx="2" />
            <line x1="9" y1="15.5" x2="11" y2="15.5" />
          </svg>
          {status === 'submitting' ? 'Sending…' : 'Text me the app'}
        </button>
      </form>
      <p className="text-xs text-[#ADA3BC] max-w-xs leading-relaxed">
        By submitting, you agree to receive one text message with a link to the app. Msg and data rates may apply. Reply STOP to opt out, HELP for help. See our{' '}
        <Link href="/privacy" className="underline hover:text-[#6E6290]">Privacy Policy</Link>.
      </p>
    </div>
  );
}

function ProContactForm({ className = '' }: { className?: string }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('submitting');
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') {
    return <p className="text-sm font-medium text-[#059669]">Got it. We'll be in touch soon.</p>;
  }

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="flex-1 rounded-lg border border-[#E2DCE8] bg-white text-[#2E2443] placeholder-[#B7AEC4] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:border-[#5B3F8C] focus:ring-[#5B3F8C]/20"
        />
        <button
          type="submit"
          disabled={status === 'submitting' || !email.trim()}
          className="rounded-lg px-5 py-2.5 text-sm font-semibold bg-[#5B3F8C] text-white hover:bg-[#48306F] disabled:opacity-50 transition-colors whitespace-nowrap"
        >
          {status === 'submitting' ? 'Sending...' : 'Get in touch'}
        </button>
      </form>
      {status === 'error' && (
        <p className="mt-2 text-xs text-red-400">Something went wrong. Email hello@slingshotiep.com directly.</p>
      )}
    </div>
  );
}

type Feature = {
  heading: string;
  body: string;
  cta: string;
  screenshot: string;
  alt: string;
  mobileScreenshot?: string;
  clip?: string;
};

const FEATURES: Feature[] = [
  {
    heading: 'Read your child\u2019s IEP in plain language.',
    body: 'Upload it and Slingshot reads it back to you: every goal, service, and accommodation, in plain language, with the page each one came from. No more flipping through 24 loose pages the night before.',
    cta: 'Try it with your IEP',
    screenshot: '/clips/plain-poster.png',
    clip: '/clips/plain.mp4',
    alt: 'Slingshot showing an IEP\u2019s accommodations in plain language',
  },
  {
    heading: 'You deserve to feel all caught up.',
    body: 'Progress reports arrive on the school\'s schedule, therapy updates on another, and email whenever someone remembers. Slingshot pulls them into one place: what is done, what is next, and what your advocate asked for.',
    cta: 'Try it with your IEP',
    screenshot: '/clips/caughtup-poster.png',
    clip: '/clips/caughtup.mp4',
    alt: 'Slingshot home showing the next step and the list of tasks before the meeting',
  },
  {
    heading: 'What you see at home belongs in the meeting.',
    body: 'Log daily observations on your phone. Connect therapy notes and progress reports. Slingshot carries it all into your meeting prep, so the team hears what you see at home alongside what the school reports.',
    cta: 'Build your story',
    screenshot: '/web/screenshot-your-story-web.png',
    mobileScreenshot: '/web/screenshot-your-story-mobile.png',
    alt: 'Slingshot meeting prep asking a parent how a goal looks at home',
  },
];

function Screenshot({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={`block w-full rounded-md border border-[#DDD5E6] bg-white ${className}`} />
  );
}

// A looping product clip in a browser frame. Readers who ask for reduced
// motion get the clip's first frame as a still image.
function ProductClip({ src, poster, alt, className = '' }: { src: string; poster: string; alt: string; className?: string }) {
  const [still, setStill] = useState(false);
  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  return (
    <div className={`rounded-xl border border-[#DDD5E6] bg-white shadow-[0_24px_60px_-20px_rgba(46,36,67,0.35)] overflow-hidden ${className}`}>
      <div className="flex items-center gap-1.5 px-3.5 h-8 border-b border-[#EFEBF2] bg-[#FAF8FB]" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-[#E2DCE8]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#E2DCE8]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#E2DCE8]" />
        <span className="ml-3 text-[11px] text-[#8A80A0]">app.slingshotiep.com</span>
      </div>
      {still ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt={alt} className="block w-full" />
      ) : (
        <video src={src} poster={poster} autoPlay muted loop playsInline aria-label={alt} className="block w-full" />
      )}
    </div>
  );
}

function FeatureList() {
  return (
    <div className="space-y-24">
      {FEATURES.map((f, i) => (
        <div
          key={f.heading}
          className={`grid gap-8 lg:gap-14 items-start ${i % 2 === 1 ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]' : 'lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]'}`}
        >
          <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
            <h2 className="text-2xl sm:text-3xl font-bold leading-snug mb-4">{f.heading}</h2>
            <p className="text-base text-[#4A3F5C] leading-relaxed mb-6">{f.body}</p>
            <a
              href={SIGNIN_URL}
              className="inline-flex items-center gap-1.5 text-base font-bold text-[#5B3F8C] underline underline-offset-4 decoration-2 hover:text-[#48306F]"
            >
              {f.cta}
              <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
            </a>
          </div>
          {f.mobileScreenshot ? (
            <div className={`flex gap-3 items-end ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
              <Screenshot src={f.mobileScreenshot} alt="Slingshot mobile app" className="!w-[28%] shrink-0" />
              <Screenshot src={f.screenshot} alt={f.alt} className="flex-1 !w-auto min-w-0" />
            </div>
          ) : f.clip ? (
            <ProductClip src={f.clip} poster={f.screenshot} alt={f.alt} className={i % 2 === 1 ? 'lg:order-1' : ''} />
          ) : (
            <Screenshot src={f.screenshot} alt={f.alt} className={i % 2 === 1 ? 'lg:order-1' : ''} />
          )}
        </div>
      ))}
    </div>
  );
}

const team = [
  {
    initials: 'RM',
    name: 'Rob Martin',
    role: 'Co-founder',
    bio: 'Rob is a healthcare product leader and the parent of a child with a disability. He has spent over 10 years designing and building person-centered technology and operational processes for Medicaid and Medicare patients at Kaiser Permanente, Aledade, and Heyday Health. Rob holds an MPH from Yale.',
    color: '#5B3F8C',
    photo: '/team/rob-martin.jpg',
  },
  {
    initials: 'MM',
    name: 'Maddie Magnusson',
    role: 'Co-founder',
    bio: 'Maddie is a social-emotional learning specialist who has sat in more than 50 IEP meetings across DC, Maryland, and Virginia. Across her career in social learning and direct support roles, she has supported students with neurodiverse needs ages 4 to 22 in school, home, and community settings. Maddie holds an MS in Behavioral Psychology from Pepperdine University.',
    color: '#6E6290',
    photo: '/team/maddie-magnusson.jpg',
  },
  {
    initials: 'GZ',
    name: 'Greg Zorbas',
    role: 'Founding Advisor',
    bio: 'Greg is a healthcare and value-based care executive with 15 years of industry experience. As someone on the Autism spectrum, he is passionate about organizations that support the ASD community. Greg received his graduate degrees - MBA and Master of Healthcare Policy and Management, as well as his undergraduate degree from Carnegie Mellon University.',
    color: '#059669',
    photo: '/team/greg-zorbas.jpg',
  },
];

function TeamList() {
  return (
    <div>
      {/* Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((p) => (
          <div key={p.name} className="bg-white rounded-md border border-[#E2DCE8] p-5 flex flex-col gap-4">
            {p.photo ? (
              <img
                src={p.photo}
                alt={p.name}
                className="w-24 h-24 rounded-full object-cover"
              />
            ) : (
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center text-white text-2xl font-extrabold"
                style={{ backgroundColor: p.color }}
              >
                {p.initials}
              </div>
            )}
            <div>
              <p className="font-bold text-[#2E2443]">{p.name}</p>
              <p className="text-xs text-[#6E6290] mb-2">{p.role}</p>
              <p className="text-sm text-[#5A5068] leading-relaxed">{p.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F5F2F7] font-sans text-[#2E2443]">

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-[#F5F2F7]/90 backdrop-blur-sm border-b border-[#E6E0EC]">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <SlingshotLogo size="sm" />
          <div className="hidden sm:flex items-center gap-7">
            <a href="#product"   className="text-sm text-[#6E6290] hover:text-[#2E2443] transition-colors">For families</a>
            <a href="#advocates" className="text-sm text-[#6E6290] hover:text-[#2E2443] transition-colors">For advocates</a>
            <a href="#pricing"   className="text-sm text-[#6E6290] hover:text-[#2E2443] transition-colors">Pricing</a>
            <a href={SIGNIN_URL} className="text-sm text-[#6E6290] hover:text-[#2E2443] transition-colors">Sign in</a>
            <a href={SIGNIN_URL} className="inline-flex items-center rounded-lg px-4 h-9 text-sm font-semibold bg-[#5B3F8C] text-white hover:bg-[#48306F] transition-colors">Try it free</a>
          </div>
          <a href={SIGNIN_URL} className="sm:hidden inline-flex items-center rounded-lg px-3.5 h-9 text-sm font-semibold bg-[#5B3F8C] text-white">Try it free</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-14 sm:pt-16 pb-20">
        <h1 className="text-5xl sm:text-6xl font-extrabold leading-[1.05] text-balance max-w-3xl mb-10">
          No parent should walk into an IEP meeting alone.
        </h1>

        <div className="grid lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
          <div className="lg:pt-4">
            <p className="text-lg text-[#4A3F5C] leading-relaxed mb-8">
              Upload the IEP and log what you notice at home. Slingshot ties your notes to each
              goal, so you walk into the meeting with a record.
            </p>
            <a
              href={SIGNIN_URL}
              className="inline-flex items-center justify-center gap-2 rounded-lg px-7 h-12 text-base font-semibold bg-[#5B3F8C] text-white hover:bg-[#48306F] transition-colors"
            >
              Try it free
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
            </a>
            <p className="mt-3 text-sm text-[#5A5068]">Upload your IEP and prepare for the meeting free. No card needed.</p>
            <p className="mt-6 text-xs text-[#6E6290] leading-relaxed">
              Your child&rsquo;s documents stay private to your account. We never sell them or
              share them for marketing.{' '}
              <Link href="/privacy" className="underline hover:text-[#5A5068]">
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <ProductClip
            src="/clips/hero.mp4"
            poster="/clips/hero-poster.png"
            alt="A parent rates an IEP goal, adds a note from home, and gets a meeting agenda that quotes the IEP"
          />
        </div>
      </section>

      {/* Product showcase */}
      <section id="product" className="border-t border-[#E6E0EC] py-20 bg-white">
        <div className="mx-auto max-w-5xl px-6">

          <div className="mb-24">
            <FeatureList />
          </div>

          {/* Feature: Mobile — parent observations */}
          <div className="border-t border-[#EFEBF2] pt-20">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold leading-snug max-w-md">You know your child better than anyone in that room.</h2>
              <TextMeForm />
            </div>

            <div className="flex flex-col lg:flex-row gap-12 items-start">
              {/* Two phones */}
              <div className="flex gap-5 shrink-0">
                {/* Phone 1: logging */}
                <div className="w-[200px] rounded-[36px] border-4 border-[#2E2443] overflow-hidden shadow-xl bg-[#F5F2F7]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/mobile/log.png" alt="Slingshot goal check-in with a parent’s note from home" className="w-full block" />
                </div>
                {/* Phone 2: meeting prep */}
                <div className="w-[200px] rounded-[36px] border-4 border-[#2E2443] overflow-hidden shadow-xl bg-[#F5F2F7]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/mobile/prep.png" alt="Slingshot meeting agenda with a talking point quoting the IEP" className="w-full block" />
                </div>
              </div>

              {/* Copy */}
              <div className="space-y-6 max-w-sm pt-2">
                <p className="text-sm text-[#5A5068] leading-relaxed">
                  The school team has their part of the picture. Your daily observations complete it. Log what you notice: what's improving, what's still hard, what you want the team to know.
                </p>
                <div>
                  <p className="text-sm font-semibold mb-1">Your observations, connected to their goals.</p>
                  <p className="text-sm text-[#5A5068] leading-relaxed">Slingshot maps your notes to IEP goals over time, so you come to the meeting with a record of what you have seen.</p>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-1">The evidence that changes the IEP.</p>
                  <p className="text-sm text-[#5A5068] leading-relaxed">Parent insight, trended and in context, is almost always the gap in the room. Slingshot helps you fill it.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-[#E6E0EC] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-10">Pricing</h2>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E2DCE8] bg-white p-6 flex flex-col">
              <p className="text-sm font-semibold text-[#6E6290]">Families</p>
              <h3 className="mt-1 text-xl font-bold">Free</h3>
              <ul className="mt-4 space-y-2 text-sm text-[#4A3F5C] leading-relaxed flex-1">
                <li>Upload your child&rsquo;s IEP</li>
                <li>Read it in plain language, with the page each part came from</li>
                <li>Prepare for every meeting with an agenda and talking points</li>
              </ul>
              <a href={SIGNIN_URL} className="mt-6 inline-flex items-center justify-center rounded-lg h-11 text-sm font-semibold bg-[#5B3F8C] text-white hover:bg-[#48306F] transition-colors">Try it free</a>
            </div>
            <div className="rounded-2xl border border-[#5B3F8C] bg-white p-6 flex flex-col">
              <p className="text-sm font-semibold text-[#6E6290]">Families</p>
              <h3 className="mt-1 text-xl font-bold">Plus <span className="text-base font-semibold text-[#5A5068]">$9.99 a month</span></h3>
              <ul className="mt-4 space-y-2 text-sm text-[#4A3F5C] leading-relaxed flex-1">
                <li>Everything in Free</li>
                <li>Reads each progress report, test result, and evaluation you add</li>
                <li>Tells you when something is worth raising with the team, with a letter ready to send</li>
              </ul>
              <p className="mt-6 text-xs text-[#6E6290] leading-relaxed">Free until two weeks after Slingshot reads your next progress report from school, four months at most. No card needed. Free for families who qualify for free or reduced price school lunch.</p>
            </div>
            <div className="rounded-2xl border border-dashed border-[#D5CCE0] bg-[#FAF8FB] p-6 flex flex-col">
              <p className="text-sm font-semibold text-[#6E6290]">Advocates</p>
              <h3 className="mt-1 text-xl font-bold">Coming 2027</h3>
              <p className="mt-4 text-sm text-[#4A3F5C] leading-relaxed flex-1">A case file for every family on your caseload, built from the documents they share with you.</p>
              <a href="#advocates" className="mt-6 inline-flex items-center justify-center rounded-lg h-11 text-sm font-semibold border border-[#E2DCE8] text-[#5A5068] hover:text-[#2E2443] hover:border-[#B7AEC4] transition-colors">Get in touch</a>
            </div>
          </div>
        </div>
      </section>

      {/* Advocates */}
      <section id="advocates" className="bg-[#FAF8FB] border-t border-[#E6E0EC] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <span className="inline-block rounded-full bg-[#F3EEF9] px-3 py-1 text-xs font-semibold text-[#5B3F8C] mb-4">Coming 2027</span>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 max-w-sm leading-snug">For advocates.</h2>
          <p className="text-base text-[#5A5068] leading-relaxed max-w-sm mb-6">
            If you carry a caseload of families through IEPs, we want to build around how you already work. Leave your email and Rob will reach out personally.
          </p>
          <ProContactForm className="max-w-sm" />
        </div>
      </section>

      {/* About: the team */}
      <section id="about" className="border-t border-[#E6E0EC] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">We've been in your seat.</h2>
          <p className="text-sm text-[#6E6290] mb-8">The team that built Slingshot has sat on both sides of the IEP table.</p>
          <TeamList />
        </div>
      </section>

    </div>
  );
}
