import React, { useState, useRef } from 'react';
import {
  Dumbbell,
  Activity,
  Users,
  UserCheck,
  Compass,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  Check,
  Copy,
  Menu,
  X,
  ArrowUpRight,
  Calendar,
  ShowerHead,
  Video,
} from 'lucide-react';

type DayKey =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

interface ClassSession {
  id: string;
  time: string;
  batchWindow: string;
  name: string;
  coach: string;
  level: 'Beginner' | 'All Levels' | 'Intermediate';
}

interface CoachProfile {
  id: string;
  namePlaceholder: string;
  specialtyPlaceholder: string;
  bio: string;
  image: string;
  imageAlt: string;
}

interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  price: string;
  highlighted?: boolean;
  kicker?: string;
  summary: string;
  inclusions: string[];
}

const DAYS: DayKey[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const TIMETABLE_DATA: Record<DayKey, ClassSession[]> = {
  Monday: [
    {
      id: 'mon-1',
      time: '06:00 AM',
      batchWindow: 'Early Morning (6:00 AM – 8:30 AM)',
      name: 'Foundational Strength',
      coach: '[COACH 1 NAME]',
      level: 'Beginner',
    },
    {
      id: 'mon-2',
      time: '07:15 AM',
      batchWindow: 'Early Morning (6:00 AM – 8:30 AM)',
      name: 'Metabolic Conditioning',
      coach: '[COACH 2 NAME]',
      level: 'All Levels',
    },
    {
      id: 'mon-3',
      time: '06:00 PM',
      batchWindow: 'Evening (5:30 PM – 7:30 PM)',
      name: 'Upper Body & Core Strength',
      coach: '[COACH 1 NAME]',
      level: 'All Levels',
    },
    {
      id: 'mon-4',
      time: '07:30 PM',
      batchWindow: 'Late Evening (7:30 PM – 9:30 PM)',
      name: 'Barbell Club',
      coach: '[COACH 3 NAME]',
      level: 'Intermediate',
    },
  ],
  Tuesday: [
    {
      id: 'tue-1',
      time: '06:00 AM',
      batchWindow: 'Early Morning (6:00 AM – 8:30 AM)',
      name: 'Engine & AirBike HIIT',
      coach: '[COACH 2 NAME]',
      level: 'All Levels',
    },
    {
      id: 'tue-2',
      time: '07:15 AM',
      batchWindow: 'Early Morning (6:00 AM – 8:30 AM)',
      name: 'Mobility & Kettlebell Flow',
      coach: '[COACH 3 NAME]',
      level: 'Beginner',
    },
    {
      id: 'tue-3',
      time: '06:00 PM',
      batchWindow: 'Evening (5:30 PM – 7:30 PM)',
      name: 'Athletic Conditioning',
      coach: '[COACH 2 NAME]',
      level: 'All Levels',
    },
    {
      id: 'tue-4',
      time: '07:30 PM',
      batchWindow: 'Late Evening (7:30 PM – 9:30 PM)',
      name: 'Lower Body Power',
      coach: '[COACH 1 NAME]',
      level: 'Intermediate',
    },
  ],
  Wednesday: [
    {
      id: 'wed-1',
      time: '06:00 AM',
      batchWindow: 'Early Morning (6:00 AM – 8:30 AM)',
      name: 'Full-Body Strength Circuit',
      coach: '[COACH 1 NAME]',
      level: 'All Levels',
    },
    {
      id: 'wed-2',
      time: '07:15 AM',
      batchWindow: 'Early Morning (6:00 AM – 8:30 AM)',
      name: 'Beginner Lifting Clinic',
      coach: '[COACH 3 NAME]',
      level: 'Beginner',
    },
    {
      id: 'wed-3',
      time: '06:00 PM',
      batchWindow: 'Evening (5:30 PM – 7:30 PM)',
      name: 'Row, Sled & Turf Intervals',
      coach: '[COACH 2 NAME]',
      level: 'All Levels',
    },
    {
      id: 'wed-4',
      time: '07:30 PM',
      batchWindow: 'Late Evening (7:30 PM – 9:30 PM)',
      name: 'Core Stability & Conditioning',
      coach: '[COACH 3 NAME]',
      level: 'Beginner',
    },
  ],
  Thursday: [
    {
      id: 'thu-1',
      time: '06:00 AM',
      batchWindow: 'Early Morning (6:00 AM – 8:30 AM)',
      name: 'Strength & Hypertrophy',
      coach: '[COACH 1 NAME]',
      level: 'Intermediate',
    },
    {
      id: 'thu-2',
      time: '07:15 AM',
      batchWindow: 'Early Morning (6:00 AM – 8:30 AM)',
      name: 'Metabolic Sweat 45',
      coach: '[COACH 2 NAME]',
      level: 'All Levels',
    },
    {
      id: 'thu-3',
      time: '06:00 PM',
      batchWindow: 'Evening (5:30 PM – 7:30 PM)',
      name: 'Foundational Strength',
      coach: '[COACH 3 NAME]',
      level: 'Beginner',
    },
    {
      id: 'thu-4',
      time: '07:30 PM',
      batchWindow: 'Late Evening (7:30 PM – 9:30 PM)',
      name: 'Evening Conditioning Mix',
      coach: '[COACH 2 NAME]',
      level: 'All Levels',
    },
  ],
  Friday: [
    {
      id: 'fri-1',
      time: '06:00 AM',
      batchWindow: 'Early Morning (6:00 AM – 8:30 AM)',
      name: 'Barbell & Kettlebell Combo',
      coach: '[COACH 1 NAME]',
      level: 'All Levels',
    },
    {
      id: 'fri-2',
      time: '07:15 AM',
      batchWindow: 'Early Morning (6:00 AM – 8:30 AM)',
      name: 'Endurance Intervals',
      coach: '[COACH 2 NAME]',
      level: 'All Levels',
    },
    {
      id: 'fri-3',
      time: '06:00 PM',
      batchWindow: 'Evening (5:30 PM – 7:30 PM)',
      name: 'Full-Body Progressive Lift',
      coach: '[COACH 1 NAME]',
      level: 'Intermediate',
    },
    {
      id: 'fri-4',
      time: '07:30 PM',
      batchWindow: 'Late Evening (7:30 PM – 9:30 PM)',
      name: 'Mobility & Joint Reset',
      coach: '[COACH 3 NAME]',
      level: 'Beginner',
    },
  ],
  Saturday: [
    {
      id: 'sat-1',
      time: '07:00 AM',
      batchWindow: 'Early Morning (6:00 AM – 8:30 AM)',
      name: 'Weekend Team Conditioning',
      coach: '[COACH 2 NAME]',
      level: 'All Levels',
    },
    {
      id: 'sat-2',
      time: '08:30 AM',
      batchWindow: 'Mid-Morning (8:30 AM – 11:30 AM)',
      name: 'Technique & Barbell Workshop',
      coach: '[COACH 1 NAME]',
      level: 'Beginner',
    },
    {
      id: 'sat-3',
      time: '05:30 PM',
      batchWindow: 'Evening (5:30 PM – 7:30 PM)',
      name: 'Student & Athlete Circuit',
      coach: '[COACH 3 NAME]',
      level: 'All Levels',
    },
  ],
  Sunday: [
    {
      id: 'sun-1',
      time: '07:30 AM',
      batchWindow: 'Mid-Morning (8:30 AM – 11:30 AM)',
      name: 'Active Recovery & Mobility',
      coach: '[COACH 3 NAME]',
      level: 'All Levels',
    },
    {
      id: 'sun-2',
      time: '09:00 AM',
      batchWindow: 'Mid-Morning (8:30 AM – 11:30 AM)',
      name: 'Coached Open Floor Session',
      coach: '[COACH 1 NAME]',
      level: 'All Levels',
    },
  ],
};

const STUDIO_FEATURES = [
  {
    title: 'Strength Floor',
    description:
      'Calibrated free weights, power racks, benches, and Olympic lifting platforms built for progressive training.',
    icon: Dumbbell,
  },
  {
    title: 'Cardio Zone',
    description:
      'Rowers, air bikes, treadmills, and a dedicated conditioning turf lane for interval and endurance work.',
    icon: Activity,
  },
  {
    title: 'Group Classes',
    description:
      'Coach-led daily batches structured around strength fundamentals, metabolic conditioning, and core work.',
    icon: Users,
  },
  {
    title: 'Personal Training',
    description:
      '1-on-1 coaching tailored to your current baseline, work or college schedule, and measurable strength targets.',
    icon: UserCheck,
  },
  {
    title: 'Beginner Friendly',
    description:
      'Step-by-step form coaching and movement onboarding so first-time lifters build confidence safely.',
    icon: Compass,
  },
  {
    title: 'Morning & Evening Batches',
    description:
      'Early morning and post-work evening sessions timed around OMR office commutes and local college schedules.',
    icon: Clock,
  },
];

const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    duration: '1 Month',
    price: '₹[PRICE]',
    summary: 'Flexible month-to-month access for working professionals and students testing a routine.',
    inclusions: [
      'Full strength floor & cardio zone access',
      'Scheduled morning and evening group classes',
      'Initial movement screen & floor orientation',
      '[ADD MONTHLY PLAN TERMS / NOTES]',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    duration: '3 Months',
    price: '₹[PRICE]',
    highlighted: true,
    kicker: 'RECOMMENDED · MOST POPULAR',
    summary: 'Ninety days of structured coaching, group batches, and measurable strength progression.',
    inclusions: [
      'Full strength floor & cardio zone access',
      'Unlimited daily group conditioning & strength classes',
      '1-on-1 goal setting & progress check-in',
      '[ADD QUARTERLY FREEZE / PERK DETAILS]',
    ],
  },
  {
    id: 'annual',
    name: 'Annual',
    duration: '12 Months',
    price: '₹[PRICE]',
    summary: 'Year-round training commitment with full studio privileges and periodic coaching reviews.',
    inclusions: [
      'Full strength floor & cardio zone access',
      'Priority booking across all group batches',
      'Quarterly program & mobility review with a coach',
      '[ADD ANNUAL PERK / GUEST PASS DETAILS]',
    ],
  },
];

const COACHES: CoachProfile[] = [
  {
    id: 'coach-1',
    namePlaceholder: '[COACH 1 NAME]',
    specialtyPlaceholder: '[SPECIALTY: STRENGTH & BARBELL COACHING]',
    bio: 'Leads foundational squat, bench, and deadlift mechanics for both beginners and experienced lifters.',
    image: '/src/assets/images/coach_portrait_one_1796023032249.jpg',
    imageAlt: 'Portrait placeholder for Coach 1 inside Team Fiber Fitness Studio',
  },
  {
    id: 'coach-2',
    namePlaceholder: '[COACH 2 NAME]',
    specialtyPlaceholder: '[SPECIALTY: GROUP CONDITIONING & HIIT]',
    bio: 'Designs high-energy group sessions balancing aerobic capacity, interval pacing, and safe movement.',
    image: '/src/assets/images/coach_portrait_two_1796023031343.jpg',
    imageAlt: 'Portrait placeholder for Coach 2 inside Team Fiber Fitness Studio',
  },
  {
    id: 'coach-3',
    namePlaceholder: '[COACH 3 NAME]',
    specialtyPlaceholder: '[SPECIALTY: PERSONAL TRAINING & MOBILITY]',
    bio: 'Focuses on 1-on-1 body recomposition, desk-posture mobility, and sustainable habits for busy schedules.',
    image: '/src/assets/images/coach_portrait_three_1796023032848.jpg',
    imageAlt: 'Portrait placeholder for Coach 3 inside Team Fiber Fitness Studio',
  },
];

const BATCH_OPTIONS = [
  'Early Morning (6:00 AM – 8:30 AM)',
  'Mid-Morning (8:30 AM – 11:30 AM)',
  'Evening (5:30 PM – 7:30 PM)',
  'Late Evening (7:30 PM – 9:30 PM)',
  '[WEEKEND / CUSTOM BATCH]',
];

const GOAL_OPTIONS = [
  'Strength Training',
  'Group Classes',
  'Personal Coaching',
  'Fat Loss & Conditioning',
  'Beginner Onboarding',
];

function StudioImage({
  src,
  alt,
  fallbackLabel,
  className = '',
}: {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#18171B] text-[#A8A095] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Dumbbell className="w-8 h-8 mb-3 text-[#FF6A52]" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-display text-lg uppercase tracking-wider text-[#F5F2EC]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDay, setActiveDay] = useState<DayKey>('Monday');
  const [addressCopied, setAddressCopied] = useState(false);

  // Booking form state
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [preferredBatch, setPreferredBatch] = useState(BATCH_OPTIONS[0]);
  const [mainGoal, setMainGoal] = useState(GOAL_OPTIONS[0]);
  const [selectionNote, setSelectionNote] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ name?: string; mobile?: string }>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    mobile: string;
    batch: string;
    goal: string;
    note: string | null;
  } | null>(null);

  const bookingNameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const prefillBooking = ({
    batch,
    goal,
    note,
  }: {
    batch?: string;
    goal?: string;
    note?: string;
  }) => {
    setSubmittedRecord(null);
    if (batch && BATCH_OPTIONS.includes(batch)) {
      setPreferredBatch(batch);
    }
    if (goal && GOAL_OPTIONS.includes(goal)) {
      setMainGoal(goal);
    }
    if (note) {
      setSelectionNote(note);
    }
    scrollToSection('book');
    setTimeout(() => {
      bookingNameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleCopyAddress = () => {
    const addressText =
      'Team Fiber Fitness Studio, 1/142, KSAP Complex (Opposite Lenskart), OMR, Kelambakkam, Chennai, Tamil Nadu 603103';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(addressText).catch(() => {});
    }
    setAddressCopied(true);
    setTimeout(() => setAddressCopied(false), 2500);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; mobile?: string } = {};

    const trimmedName = name.trim();
    const digitsOnly = mobile.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.mobile = 'Enter a valid 10-digit mobile or WhatsApp number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedRecord({
      name: trimmedName,
      mobile: mobile.trim(),
      batch: preferredBatch,
      goal: mainGoal,
      note: selectionNote,
    });
  };

  const handleResetBooking = () => {
    setSubmittedRecord(null);
    setName('');
    setMobile('');
    setSelectionNote(null);
    setErrors({});
  };

  const currentClasses = TIMETABLE_DATA[activeDay];

  return (
    <div className="min-h-screen bg-[#0C0C0E] text-[#F5F2EC]">
      {/* 1. NAVIGATION — Clean 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-50 bg-[#0C0C0E]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark + Geometric Logo Placeholder */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 text-[#F5F2EC] whitespace-nowrap shrink-0 group"
            aria-label="Team Fiber Fitness Studio — Home (replace with your studio logo)"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
              aria-hidden="true"
            >
              <rect width="28" height="28" rx="4" fill="#D9432C" />
              <path
                d="M7 8H21V11.2H15.8V20.5H12.2V11.2H7V8Z"
                fill="#FFFFFF"
              />
              <path
                d="M17.5 14H21V17H17.5V14Z"
                fill="#FFFFFF"
              />
            </svg>
            <span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wider">
              Team Fiber
            </span>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D6D0C6]"
          >
            <a
              href="#studio"
              className="hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
            >
              Studio
            </a>
            <a
              href="#memberships"
              className="hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
            >
              Memberships
            </a>
            <a
              href="#timetable"
              className="hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
            >
              Timetable
            </a>
            <a
              href="#coaches"
              className="hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
            >
              Coaches
            </a>
            <a
              href="#location"
              className="hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
            >
              Location
            </a>
          </nav>

          {/* Zone 3: 1 primary action + mobile menu button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('book')}
              className="min-h-[44px] px-5 py-2 bg-[#D9432C] hover:bg-[#C03520] text-white text-sm font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Join now
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#F5F2EC] border border-white/15 rounded hover:bg-white/10 transition-colors cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="md:hidden bg-[#121215] border-t border-white/10 px-4 py-3 flex flex-col gap-1"
          >
            {[
              { label: 'Inside the studio', id: 'studio' },
              { label: 'Memberships', id: 'memberships' },
              { label: 'Class timetable', id: 'timetable' },
              { label: 'Coaches', id: 'coaches' },
              { label: 'Find the studio', id: 'location' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="min-h-[44px] w-full text-left px-3 py-2 text-base font-medium text-[#E8E2D9] hover:text-white hover:bg-white/5 rounded transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* 2. HERO — Dark Obsidian Section */}
        <section
          id="hero"
          className="relative bg-[#0C0C0E] text-[#F5F2EC] overflow-hidden border-b border-white/10"
        >
          <div className="absolute inset-0">
            <StudioImage
              src="/src/assets/images/hero_fiber_studio_1796023032493.jpg"
              alt="Team Fiber Fitness Studio interior training floor with racks and turf lane"
              fallbackLabel="Team Fiber Studio Floor [HERO PHOTO PLACEHOLDER]"
              className="w-full h-full object-cover object-center opacity-70"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0C0C0E] via-[#0C0C0E]/85 to-[#0C0C0E]/35"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0C0C0E] via-transparent to-[#0C0C0E]/40"
              aria-hidden="true"
            />
          </div>

          <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#FF6A52] mb-4">
                Team Fiber Fitness Studio · Kelambakkam
              </p>

              <h1 className="font-display font-extrabold uppercase tracking-tight leading-[0.95] text-[clamp(2.85rem,6.5vw,5.25rem)] text-white text-balance">
                Serious strength and conditioning in Kelambakkam.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#D6D0C6] leading-relaxed max-w-xl">
                Strength training, coached group classes, and personal coaching for working adults and
                students around OMR and Kelambakkam.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('book')}
                  className="min-h-[48px] px-7 py-3 bg-[#D9432C] hover:bg-[#C03520] text-white font-semibold text-base rounded transition-colors duration-150 whitespace-nowrap cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  Book a visit
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('memberships')}
                  className="min-h-[48px] px-7 py-3 bg-transparent hover:bg-white/10 text-[#F5F2EC] border border-white/30 hover:border-white/60 font-semibold text-base rounded transition-colors duration-150 whitespace-nowrap cursor-pointer inline-flex items-center justify-center"
                >
                  See memberships
                </button>
              </div>

              <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#B8B0A4]">
                <span>1/142, KSAP Complex, OMR · Kelambakkam 603103</span>
                <span aria-hidden="true">·</span>
                <span>Mon–Sat: 5:30 AM – 10:00 PM</span>
                <span aria-hidden="true">·</span>
                <span>Sun: 6:00 AM – 1:00 PM</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INSIDE THE STUDIO — Light Sand Section */}
        <section
          id="studio"
          className="bg-[#F2ECE4] text-[#141311] py-16 sm:py-24 border-b border-[#D8CFC2]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8321E] mb-2">
                Inside the studio
              </p>
              <h2 className="font-display font-bold uppercase tracking-tight text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] text-[#141311] text-balance">
                Built for focused training every day.
              </h2>
              <p className="mt-3 text-base text-[#4A453E] leading-relaxed">
                Whether you lift before work, drop in between college lectures, or start from scratch
                with a coach, the floor is laid out to keep sessions structured.
              </p>
            </div>

            <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Studio Photography Placeholder */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="relative flex-1 min-h-[260px] rounded overflow-hidden border border-[#D4CAC0] bg-[#18171B]">
                  <StudioImage
                    src="/src/assets/images/studio_strength_floor_1796023032470.jpg"
                    alt="Team Fiber Fitness Studio strength floor with dumbbells and squat racks"
                    fallbackLabel="[STUDIO PHOTO PLACEHOLDER]"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-xs text-[#5E574E]">
                  [STUDIO PHOTO PLACEHOLDER] — Replace with your Kelambakkam training floor image.
                </p>
              </div>

              {/* 6 Features Matrix */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 content-start">
                {STUDIO_FEATURES.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.title}
                      className="pt-5 border-t border-[#CFC5B7] flex flex-col gap-2"
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className="w-5 h-5 text-[#B8321E] shrink-0"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <h3 className="font-display font-bold uppercase tracking-wide text-xl text-[#141311]">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-[15px] text-[#4A453E] leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Studio Facilities Strip */}
            <div className="mt-10 pt-8 border-t border-[#CFC5B7] grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <ShowerHead
                  className="w-5 h-5 text-[#B8321E] mt-0.5 shrink-0"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display font-bold uppercase tracking-wide text-lg text-[#141311]">
                    Showers
                  </h3>
                  <p className="text-sm text-[#4A453E] leading-relaxed">
                    Clean shower facilities on-site so you can train before work or college and head
                    straight out.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Video
                  className="w-5 h-5 text-[#B8321E] mt-0.5 shrink-0"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display font-bold uppercase tracking-wide text-lg text-[#141311]">
                    Online Classes
                  </h3>
                  <p className="text-sm text-[#4A453E] leading-relaxed">
                    Live coached virtual sessions for days you work from home, travel, or train
                    remotely.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check
                  className="w-5 h-5 text-[#B8321E] mt-0.5 shrink-0"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display font-bold uppercase tracking-wide text-lg text-[#141311]">
                    Restrooms
                  </h3>
                  <p className="text-sm text-[#4A453E] leading-relaxed">
                    Separate, hygienic changing rooms and restrooms maintained throughout daily
                    studio hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. MEMBERSHIPS — Dark Obsidian Section */}
        <section
          id="memberships"
          className="bg-[#0C0C0E] text-[#F5F2EC] py-16 sm:py-24 border-b border-white/10"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A52] mb-2">
                  Memberships
                </p>
                <h2 className="font-display font-bold uppercase tracking-tight text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] text-white text-balance">
                  Clear plans in rupees.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#B8B0A4] max-w-md">
                Replace ₹[PRICE] with your studio rates. Student or corporate OMR details can be
                added in the notes below.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {MEMBERSHIP_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between p-6 sm:p-8 rounded border transition-colors ${
                    plan.highlighted
                      ? 'bg-[#171518] border-[#E04832]'
                      : 'bg-[#131316] border-white/12'
                  }`}
                >
                  <div>
                    <div className="min-h-[22px] mb-2">
                      {plan.kicker ? (
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FF6A52]">
                          {plan.kicker}
                        </p>
                      ) : (
                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#9E9689]">
                          {plan.duration}
                        </p>
                      )}
                    </div>

                    <h3 className="font-display font-bold uppercase text-3xl text-white tracking-wide">
                      {plan.name}
                    </h3>

                    <div className="mt-4 pb-5 border-b border-white/10 flex items-baseline gap-2">
                      <span className="font-display font-extrabold text-4xl sm:text-5xl text-white tabular-nums tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-sm text-[#B8B0A4]">/ {plan.duration.toLowerCase()}</span>
                    </div>

                    <p className="mt-5 text-sm text-[#D6D0C6] leading-relaxed">{plan.summary}</p>

                    <ul className="mt-5 space-y-3">
                      {plan.inclusions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#E6E0D7]"
                        >
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              plan.highlighted ? 'text-[#FF6A52]' : 'text-[#B8B0A4]'
                            }`}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      prefillBooking({
                        goal: 'Strength Training',
                        note: `Interested in ${plan.name} membership (${plan.price})`,
                      })
                    }
                    className={`mt-8 min-h-[48px] w-full px-5 py-3 rounded font-semibold text-sm sm:text-base transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      plan.highlighted
                        ? 'bg-[#D9432C] hover:bg-[#C03520] text-white'
                        : 'bg-white/10 hover:bg-white/18 text-white border border-white/15'
                    }`}
                  >
                    Choose {plan.name}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CLASS TIMETABLE — Light Sand Section */}
        <section
          id="timetable"
          className="bg-[#F2ECE4] text-[#141311] py-16 sm:py-24 border-b border-[#D8CFC2]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8321E] mb-2">
                Class timetable
              </p>
              <h2 className="font-display font-bold uppercase tracking-tight text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] text-[#141311] text-balance">
                Monday to Sunday schedule.
              </h2>
              <p className="mt-3 text-base text-[#4A453E]">
                Select a day to view morning and evening batches. Tap Reserve to pre-fill your trial
                request.
              </p>
            </div>

            {/* Day Tabs — Scrollable horizontal strip on mobile, single-line controls */}
            <div
              role="tablist"
              aria-label="Class timetable days"
              className="mt-8 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 border-b border-[#CFC5B7]"
            >
              {DAYS.map((day) => {
                const isSelected = activeDay === day;
                return (
                  <button
                    key={day}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`panel-${day}`}
                    id={`tab-${day}`}
                    onClick={() => setActiveDay(day)}
                    className={`min-h-[44px] px-4 py-2 text-sm font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#141311] text-[#F2ECE4]'
                        : 'bg-[#E6DFD5] text-[#3A352F] hover:bg-[#DDD4C7] hover:text-[#141311]'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Timetable Rows */}
            <div
              role="tabpanel"
              id={`panel-${activeDay}`}
              aria-labelledby={`tab-${activeDay}`}
              className="mt-6"
            >
              {/* Desktop Column Header */}
              <div className="hidden md:grid md:grid-cols-12 gap-4 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#5E574E] border-b border-[#CFC5B7]">
                <div className="col-span-2">Time</div>
                <div className="col-span-4">Class</div>
                <div className="col-span-3">Coach</div>
                <div className="col-span-1">Level</div>
                <div className="col-span-2 text-right">Action</div>
              </div>

              <div className="divide-y divide-[#CFC5B7] border-b border-[#CFC5B7]">
                {currentClasses.map((session) => (
                  <div
                    key={session.id}
                    className="py-4 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-start md:items-center hover:bg-[#EAE3D8]/70 transition-colors"
                  >
                    <div className="md:col-span-2 font-display font-bold text-xl text-[#141311] tabular-nums">
                      {session.time}
                    </div>

                    <div className="md:col-span-4 font-semibold text-base text-[#141311]">
                      {session.name}
                    </div>

                    <div className="md:col-span-3 text-sm text-[#4A453E]">
                      <span className="md:hidden font-medium text-[#5E574E]">Coach: </span>
                      {session.coach}
                    </div>

                    <div className="md:col-span-1 text-sm font-medium text-[#4A453E]">
                      <span className="md:hidden font-medium text-[#5E574E]">Level: </span>
                      {session.level}
                    </div>

                    <div className="md:col-span-2 md:flex md:justify-end pt-1 md:pt-0">
                      <button
                        type="button"
                        onClick={() =>
                          prefillBooking({
                            batch: session.batchWindow,
                            goal: 'Group Classes',
                            note: `${activeDay} · ${session.time} — ${session.name} (${session.coach})`,
                          })
                        }
                        className="min-h-[44px] w-full md:w-auto px-5 py-2 bg-[#D9432C] hover:bg-[#C03520] text-white text-sm font-semibold rounded transition-colors duration-150 whitespace-nowrap cursor-pointer"
                      >
                        Reserve
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-[#5E574E]">
                Schedule times and coach assignments can be updated with your confirmed batch timings.
              </p>
            </div>
          </div>
        </section>

        {/* 6. COACHES — Dark Obsidian Section */}
        <section
          id="coaches"
          className="bg-[#0C0C0E] text-[#F5F2EC] py-16 sm:py-24 border-b border-white/10"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A52] mb-2">
                Coaches
              </p>
              <h2 className="font-display font-bold uppercase tracking-tight text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] text-white text-balance">
                Guided by floor coaches.
              </h2>
              <p className="mt-3 text-base text-[#B8B0A4]">
                Work directly with our coaching staff on lifting technique, conditioning pacing, or
                1-on-1 personal training.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {COACHES.map((coach) => (
                <article
                  key={coach.id}
                  className="bg-[#131316] border border-white/12 rounded overflow-hidden flex flex-col"
                >
                  <div className="aspect-[3/4] w-full bg-[#1B1A1E] overflow-hidden border-b border-white/10">
                    <StudioImage
                      src={coach.image}
                      alt={coach.imageAlt}
                      fallbackLabel={`${coach.namePlaceholder} [PHOTO]`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#9E9689] mb-1">[COACH PHOTO PLACEHOLDER]</p>
                      <h3 className="font-display font-bold uppercase text-2xl text-white tracking-wide">
                        {coach.namePlaceholder}
                      </h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#FF6A52]">
                        {coach.specialtyPlaceholder}
                      </p>
                      <p className="mt-3 text-sm text-[#D6D0C6] leading-relaxed">{coach.bio}</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() =>
                          prefillBooking({
                            goal: 'Personal Coaching',
                            note: `1-on-1 coaching session with ${coach.namePlaceholder}`,
                          })
                        }
                        className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#FF6A52] transition-colors cursor-pointer"
                      >
                        <span>Book a session</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FIND THE STUDIO — Light Sand Section */}
        <section
          id="location"
          className="bg-[#F2ECE4] text-[#141311] py-16 sm:py-24 border-b border-[#D8CFC2]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8321E] mb-2">
                Find the studio
              </p>
              <h2 className="font-display font-bold uppercase tracking-tight text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] text-[#141311] text-balance">
                Kelambakkam, Chennai 603103.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Contact & Address Details */}
              <div className="lg:col-span-5 bg-[#EAE3D8] border border-[#CFC5B7] rounded p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8321E] mb-1.5">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                      <span>Address</span>
                    </div>
                    <p className="text-base font-medium text-[#141311] leading-relaxed">
                      Team Fiber Fitness Studio
                      <br />
                      1/142, KSAP Complex (Opposite Lenskart)
                      <br />
                      Old Mahabalipuram Road (OMR), Kelambakkam, Chennai, Tamil Nadu 603103
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="mt-3 min-h-[44px] px-4 py-2 inline-flex items-center gap-2 text-sm font-semibold text-[#141311] bg-[#F2ECE4] hover:bg-white border border-[#C7BDB0] rounded transition-colors cursor-pointer"
                    >
                      {addressCopied ? (
                        <>
                          <Check className="w-4 h-4 text-[#B8321E]" aria-hidden="true" />
                          <span>Address copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy address</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="pt-5 border-t border-[#CFC5B7]">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8321E] mb-1.5">
                      <Clock className="w-4 h-4" aria-hidden="true" />
                      <span>Opening hours</span>
                    </div>
                    <p className="text-sm sm:text-base text-[#141311]">
                      Monday – Saturday: <span className="font-semibold tabular-nums">5:30 AM – 10:00 PM</span>
                    </p>
                    <p className="text-sm sm:text-base text-[#4A453E] mt-1">
                      Sunday: <span className="font-semibold tabular-nums">6:00 AM – 1:00 PM</span>
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#CFC5B7]">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8321E] mb-1.5">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Phone &amp; WhatsApp</span>
                    </div>
                    <a
                      href="tel:+918754955844"
                      className="text-base font-semibold text-[#141311] hover:text-[#B8321E] tabular-nums underline-offset-4 hover:underline"
                    >
                      +91 87549 55844
                    </a>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <a
                        href="https://wa.me/918754955844"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 text-sm font-semibold text-white bg-[#D9432C] hover:bg-[#C03520] rounded transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Message on WhatsApp</span>
                      </a>
                      <a
                        href="tel:+918754955844"
                        className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 text-sm font-semibold text-[#141311] bg-[#F2ECE4] hover:bg-white border border-[#C7BDB0] rounded transition-colors"
                      >
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        <span>Call studio</span>
                      </a>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#CFC5B7]">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8321E] mb-1.5">
                      <ShowerHead className="w-4 h-4" aria-hidden="true" />
                      <span>Studio Facilities</span>
                    </div>
                    <p className="text-sm sm:text-base text-[#141311] font-medium">
                      Showers · Restrooms · Online Classes
                    </p>
                    <p className="text-sm text-[#4A453E] mt-1">
                      On-site showers and restrooms available during all studio hours, plus live
                      online classes for remote training days.
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#CFC5B7] text-sm text-[#4A453E] flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-semibold text-[#141311]">Social:</span>
                  <span>[INSTAGRAM HANDLE]</span>
                  <span aria-hidden="true">·</span>
                  <span>[FACEBOOK / YOUTUBE]</span>
                </div>
              </div>

              {/* Architectural Map Placeholder */}
              <div className="lg:col-span-7 bg-[#E4DDD2] border border-[#CFC5B7] rounded overflow-hidden flex flex-col justify-between min-h-[340px]">
                <div className="px-5 py-3.5 border-b border-[#CFC5B7] flex flex-wrap items-center justify-between gap-2 bg-[#EAE3D8]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#141311]">
                    [MAP PLACEHOLDER — EMBED GOOGLE MAPS]
                  </span>
                  <span className="text-xs text-[#5E574E] tabular-nums">
                    PIN 603103 · Kelambakkam Junction
                  </span>
                </div>

                <div className="relative flex-1 min-h-[260px] flex items-center justify-center p-6">
                  {/* Clean SVG Street Grid Schematic for Kelambakkam / OMR */}
                  <svg
                    viewBox="0 0 640 360"
                    className="absolute inset-0 w-full h-full object-cover"
                    aria-hidden="true"
                  >
                    <rect width="640" height="360" fill="#E6DFD4" />
                    {/* Subtle Grid */}
                    <g stroke="#D5CCC0" strokeWidth="1">
                      <line x1="0" y1="72" x2="640" y2="72" />
                      <line x1="0" y1="144" x2="640" y2="144" />
                      <line x1="0" y1="216" x2="640" y2="216" />
                      <line x1="0" y1="288" x2="640" y2="288" />
                      <line x1="128" y1="0" x2="128" y2="360" />
                      <line x1="256" y1="0" x2="256" y2="360" />
                      <line x1="384" y1="0" x2="384" y2="360" />
                      <line x1="512" y1="0" x2="512" y2="360" />
                    </g>
                    {/* Major Roads: OMR & Vandalur-Kelambakkam Rd */}
                    <path
                      d="M360 0 L315 360"
                      stroke="#C4B9AA"
                      strokeWidth="12"
                      fill="none"
                    />
                    <path
                      d="M0 190 L640 165"
                      stroke="#C4B9AA"
                      strokeWidth="10"
                      fill="none"
                    />
                    <path
                      d="M170 0 L220 360"
                      stroke="#CFC5B7"
                      strokeWidth="5"
                      fill="none"
                    />
                    <circle cx="337" cy="177" r="14" fill="#D5CCC0" stroke="#A69B8C" strokeWidth="2" />
                    <text
                      x="372"
                      y="64"
                      fill="#5E574E"
                      fontSize="11"
                      fontFamily="DM Sans, sans-serif"
                      fontWeight="600"
                    >
                      OLD MAHABALIPURAM RD (OMR)
                    </text>
                    <text
                      x="32"
                      y="175"
                      fill="#5E574E"
                      fontSize="11"
                      fontFamily="DM Sans, sans-serif"
                      fontWeight="600"
                    >
                      VANDALUR – KELAMBAKKAM RD
                    </text>
                  </svg>

                  {/* Center Studio Pin Card */}
                  <div className="relative z-10 bg-[#0C0C0E] text-[#F5F2EC] px-5 py-4 rounded border border-white/15 max-w-xs text-center shadow-sm">
                    <div className="w-8 h-8 rounded-full bg-[#D9432C] text-white flex items-center justify-center mx-auto mb-2">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <p className="font-display font-bold uppercase tracking-wide text-lg text-white">
                      Team Fiber Fitness Studio
                    </p>
                    <p className="text-xs text-[#B8B0A4] mt-0.5">
                      1/142, KSAP Complex, Opposite Lenskart · OMR, Kelambakkam 603103
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. BOOKING FORM — Dark Obsidian Section */}
        <section
          id="book"
          className="bg-[#0C0C0E] text-[#F5F2EC] py-16 sm:py-24 border-b border-white/10"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Editorial Guidance */}
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A52] mb-2">
                  Book a visit
                </p>
                <h2 className="font-display font-bold uppercase tracking-tight text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] text-white text-balance">
                  Start with a studio walkthrough or trial batch.
                </h2>
                <p className="mt-4 text-base text-[#D6D0C6] leading-relaxed">
                  Share your preferred batch timing and training goal. Our front desk will confirm
                  your slot by call or WhatsApp.
                </p>

                <div className="mt-8 pt-6 border-t border-white/12 space-y-3 text-sm text-[#B8B0A4]">
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-4 h-4 text-[#FF6A52] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Morning and evening batches available Monday through Saturday.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <UserCheck className="w-4 h-4 text-[#FF6A52] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Beginner-friendly floor orientation included on your first visit.</span>
                  </div>
                </div>
              </div>

              {/* Right Form Card */}
              <div className="lg:col-span-7 bg-[#131316] border border-white/12 rounded p-6 sm:p-8">
                {submittedRecord ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="py-4 space-y-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-[#D9432C] text-white flex items-center justify-center shrink-0">
                        <Check className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6A52]">
                          Request received
                        </p>
                        <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white">
                          Visit booked for {submittedRecord.name}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-[#D6D0C6] leading-relaxed">
                      We have logged your details. Our team will reach out on{' '}
                      <span className="font-semibold text-white tabular-nums">
                        {submittedRecord.mobile}
                      </span>{' '}
                      from <span className="text-white tabular-nums">+91 87549 55844</span> to confirm
                      your entry time.
                    </p>

                    <div className="bg-[#0C0C0E] border border-white/10 rounded p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="block text-xs text-[#9E9689]">Preferred batch</span>
                        <span className="font-medium text-white">{submittedRecord.batch}</span>
                      </div>
                      <div>
                        <span className="block text-xs text-[#9E9689]">Main goal</span>
                        <span className="font-medium text-white">{submittedRecord.goal}</span>
                      </div>
                      {submittedRecord.note && (
                        <div className="sm:col-span-2 pt-2 border-t border-white/10">
                          <span className="block text-xs text-[#9E9689]">Selected option</span>
                          <span className="font-medium text-[#FF6A52]">
                            {submittedRecord.note}
                          </span>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleResetBooking}
                      className="min-h-[48px] px-6 py-3 bg-white/10 hover:bg-white/18 text-white text-sm font-semibold rounded border border-white/15 transition-colors cursor-pointer"
                    >
                      Submit another booking
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} noValidate className="space-y-5">
                    {selectionNote && (
                      <div className="bg-[#1C191A] border border-[#E04832]/50 rounded px-4 py-3 flex items-center justify-between gap-3">
                        <div className="text-sm">
                          <span className="text-xs uppercase tracking-wider text-[#FF6A52] font-semibold block">
                            Selected
                          </span>
                          <span className="text-white font-medium">{selectionNote}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectionNote(null)}
                          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-xs text-[#D6D0C6] hover:text-white cursor-pointer"
                          aria-label="Clear selected class or plan"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-sm font-medium text-[#E8E2D9] mb-2"
                        >
                          Full name
                        </label>
                        <input
                          ref={bookingNameInputRef}
                          id="booking-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Your name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'booking-name-error' : undefined}
                          className="min-h-[48px] w-full px-4 py-3 bg-[#0C0C0E] border border-white/20 rounded text-base text-white placeholder:text-[#7D776D] focus:border-[#FF6A52] focus:outline-none"
                        />
                        {errors.name && (
                          <p
                            id="booking-name-error"
                            className="mt-1.5 text-xs font-medium text-[#FF8A75]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Mobile number */}
                      <div>
                        <label
                          htmlFor="booking-mobile"
                          className="block text-sm font-medium text-[#E8E2D9] mb-2"
                        >
                          Mobile / WhatsApp number
                        </label>
                        <input
                          id="booking-mobile"
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          required
                          value={mobile}
                          onChange={(e) => {
                            setMobile(e.target.value);
                            if (errors.mobile)
                              setErrors((prev) => ({ ...prev, mobile: undefined }));
                          }}
                          placeholder="10-digit mobile number"
                          aria-invalid={Boolean(errors.mobile)}
                          aria-describedby={errors.mobile ? 'booking-mobile-error' : undefined}
                          className="min-h-[48px] w-full px-4 py-3 bg-[#0C0C0E] border border-white/20 rounded text-base text-white placeholder:text-[#7D776D] tabular-nums focus:border-[#FF6A52] focus:outline-none"
                        />
                        {errors.mobile && (
                          <p
                            id="booking-mobile-error"
                            className="mt-1.5 text-xs font-medium text-[#FF8A75]"
                          >
                            {errors.mobile}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Preferred batch */}
                      <div>
                        <label
                          htmlFor="booking-batch"
                          className="block text-sm font-medium text-[#E8E2D9] mb-2"
                        >
                          Preferred batch
                        </label>
                        <select
                          id="booking-batch"
                          name="batch"
                          value={preferredBatch}
                          onChange={(e) => setPreferredBatch(e.target.value)}
                          className="min-h-[48px] w-full px-4 py-3 bg-[#0C0C0E] border border-white/20 rounded text-base text-white focus:border-[#FF6A52] focus:outline-none cursor-pointer"
                        >
                          {BATCH_OPTIONS.map((batch) => (
                            <option key={batch} value={batch}>
                              {batch}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Main goal */}
                      <div>
                        <label
                          htmlFor="booking-goal"
                          className="block text-sm font-medium text-[#E8E2D9] mb-2"
                        >
                          Main goal
                        </label>
                        <select
                          id="booking-goal"
                          name="goal"
                          value={mainGoal}
                          onChange={(e) => setMainGoal(e.target.value)}
                          className="min-h-[48px] w-full px-4 py-3 bg-[#0C0C0E] border border-white/20 rounded text-base text-white focus:border-[#FF6A52] focus:outline-none cursor-pointer"
                        >
                          {GOAL_OPTIONS.map((goal) => (
                            <option key={goal} value={goal}>
                              {goal}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="min-h-[52px] w-full px-6 py-3.5 bg-[#D9432C] hover:bg-[#C03520] text-white font-semibold text-base rounded transition-colors duration-150 cursor-pointer"
                    >
                      Request booking confirmation
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 9. FOOTER — Quiet Dark Footer */}
      <footer className="bg-[#08080A] text-[#B8B0A4] py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
            <div className="md:col-span-5">
              <p className="font-display font-bold uppercase text-2xl text-white tracking-wider">
                Team Fiber Fitness Studio
              </p>
              <p className="mt-2 text-sm text-[#9E9689] max-w-sm leading-relaxed">
                Strength training, group classes, and personal coaching in Kelambakkam.
                <br />
                [REPLACE WITH YOUR LOGO &amp; STUDIO PHOTOS]
              </p>
            </div>

            <div className="md:col-span-4 text-sm space-y-1.5">
              <p className="font-semibold text-white uppercase tracking-wider text-xs mb-2">
                Studio Address
              </p>
              <p>1/142, KSAP Complex (Opposite Lenskart)</p>
              <p>OMR, Kelambakkam, Chennai, Tamil Nadu 603103</p>
              <p className="pt-1 text-[#9E9689] tabular-nums">
                Mon–Sat: 5:30 AM – 10:00 PM · Sun: 6:00 AM – 1:00 PM
              </p>
            </div>

            <div className="md:col-span-3 text-sm space-y-1.5">
              <p className="font-semibold text-white uppercase tracking-wider text-xs mb-2">
                Contact
              </p>
              <p className="tabular-nums">
                Phone / WhatsApp:{' '}
                <a href="tel:+918754955844" className="text-white hover:text-[#FF6A52]">
                  +91 87549 55844
                </a>
              </p>
              <p>Email: [EMAIL ADDRESS]</p>
              <p>Social: [SOCIAL LINKS]</p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8C857A]">
            <p>© 2026 Team Fiber Fitness Studio. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#studio" className="hover:text-white transition-colors py-1">
                Studio
              </a>
              <a href="#memberships" className="hover:text-white transition-colors py-1">
                Memberships
              </a>
              <a href="#timetable" className="hover:text-white transition-colors py-1">
                Timetable
              </a>
              <a href="#coaches" className="hover:text-white transition-colors py-1">
                Coaches
              </a>
              <a href="#book" className="hover:text-white transition-colors py-1">
                Book a visit
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
