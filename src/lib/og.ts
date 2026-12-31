/**
 * Social preview cards.
 *
 * The frames are rendered by /og-preview.html and screenshotted to
 * public/og/*.png by `npm run og`, so the cards use the site's real fonts and
 * real palette instead of an approximation drawn in an image library. The PNGs
 * are committed, because Playwright is not a CI dependency.
 *
 * `slug` is both the card's element id and its output filename.
 */
export interface OgCard {
    slug: string;
    /** Gold badge above the title. Only for an award. */
    badge?: string;
    title: string;
    /** One line under the title. Keep it under about 110 characters. */
    subtitle: string;
    /** Facts along the maroon band, e.g. headline numbers. */
    facts: string[];
    /** Which blended photo stands on the band, if any. */
    photo?: 'award' | 'headset';
}

export const OG_CARDS: OgCard[] = [
    {
        slug: 'default',
        title: 'Cabe Robertson',
        subtitle: 'RF, embedded, sensor fusion and simulation. Seeking a Summer 2027 internship.',
        facts: ['1st place, IEEE MYOSA 6.0', 'U.S. Person, ITAR/EAR eligible', 'Grad May 2028'],
        photo: 'award',
    },
    {
        slug: 'projects',
        title: 'Every build, with its numbers',
        subtitle: 'Hardware, RF, embedded and signal processing, each with constraints, tradeoffs and results.',
        facts: ['$219 RF demonstrator', '~10 dB noise cut', '$168K production BOM'],
    },
    {
        slug: 'crashguard',
        badge: '1st place, IEEE MYOSA 6.0',
        title: 'MYOSA CrashGuard',
        subtitle: 'Autonomous crash detection with AI emergency calling, on ESP32 and MPU6050.',
        facts: ['5.0 g dynamic trigger', '100 Hz sampling', '10 s cancel window'],
        photo: 'award',
    },
    {
        slug: 'experience',
        title: 'Four engineering roles',
        subtitle: 'Defense RF, unmanned systems production, motor drive, and communications research.',
        facts: ['Syndetix', 'ETV America', 'GILZ', 'Mitchell Coding Group'],
    },
    {
        slug: 'skills',
        title: 'What I can do on day one',
        subtitle: 'Simulation, RF and electronic warfare, sensor fusion and DSP, embedded firmware, lab and test.',
        facts: ['NVIDIA Isaac Sim', 'ESP32 / C', 'Python / MATLAB', 'Oscilloscope & SA'],
    },
    {
        slug: 'contact',
        title: 'Available Summer 2027',
        subtitle: 'Las Cruces, NM, and open to relocation. U.S. Person, ITAR/EAR eligible.',
        facts: ['caberobertson@gmail.com', 'linkedin.com/in/caberobertson'],
        photo: 'headset',
    },
];

/** Absolute URL of the card a page should advertise. */
export const ogImageFor = (slug: string, site: string | URL) =>
    new URL(`/og/${slug}.png`, site).href;
