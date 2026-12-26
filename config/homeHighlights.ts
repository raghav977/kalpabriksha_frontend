// "Navigating the future" section on the homepage.
// Edited from Admin > Homepage; the values below show until it is first saved.

export const HOME_HIGHLIGHTS_KEY = 'home_highlights';

export interface HomeHighlights {
  eyebrow: string;
  title: string;
  description: string;
  stats: { value: string; label: string }[];
}

export const defaultHomeHighlights: HomeHighlights = {
  eyebrow: 'NAVIGATING THE FUTURE',
  title: 'KES Is The Leader In Engineering Consultancy',
  description:
    'With Nepal as our headquarters, we combine local expertise with international best practices to deliver world-class engineering solutions. Our commitment to research, innovation, and sustainable development sets us apart.',
  stats: [
    { value: '4+', label: 'Active Projects' },
    { value: '3.7', label: 'MW Under Development' },
    { value: '5+', label: 'Expert Engineers' },
    { value: '100%', label: 'Client Satisfaction' },
  ],
};
