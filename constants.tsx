
import React from 'react';
import { ZodiacSign, Astrologer } from './types';

export const ZODIAC_SIGNS: ZodiacSign[] = [
  { name: 'Aries', dateRange: 'Mar 21 - Apr 19', element: 'Fire', icon: '♈' },
  { name: 'Taurus', dateRange: 'Apr 20 - May 20', element: 'Earth', icon: '♉' },
  { name: 'Gemini', dateRange: 'May 21 - Jun 20', element: 'Air', icon: '♊' },
  { name: 'Cancer', dateRange: 'Jun 21 - Jul 22', element: 'Water', icon: '♋' },
  { name: 'Leo', dateRange: 'Jul 23 - Aug 22', element: 'Fire', icon: '♌' },
  { name: 'Virgo', dateRange: 'Aug 23 - Sep 22', element: 'Earth', icon: '♍' },
  { name: 'Libra', dateRange: 'Sep 23 - Oct 22', element: 'Air', icon: '♎' },
  { name: 'Scorpio', dateRange: 'Oct 23 - Nov 21', element: 'Water', icon: '♏' },
  { name: 'Sagittarius', dateRange: 'Nov 22 - Dec 21', element: 'Fire', icon: '♐' },
  { name: 'Capricorn', dateRange: 'Dec 22 - Jan 19', element: 'Earth', icon: '♑' },
  { name: 'Aquarius', dateRange: 'Jan 20 - Feb 18', element: 'Air', icon: '♒' },
  { name: 'Pisces', dateRange: 'Feb 19 - Mar 20', element: 'Water', icon: '♓' }
];

export const FEATURED_ASTROLOGERS: Astrologer[] = [
  {
    id: '1',
    name: 'Acharya Vayu',
    specialty: 'Vedic Astrology',
    experience: 15,
    rating: 4.9,
    price: 45,
    image: 'https://picsum.photos/seed/astro1/200/200',
    status: 'online'
  },
  {
    id: '2',
    name: 'Dr. Stella Maris',
    specialty: 'Tarot & Numerology',
    experience: 10,
    rating: 4.8,
    price: 30,
    image: 'https://picsum.photos/seed/astro2/200/200',
    status: 'online'
  },
  {
    id: '3',
    name: 'Swami Atman',
    specialty: 'KP Astrology',
    experience: 22,
    rating: 5.0,
    price: 60,
    image: 'https://picsum.photos/seed/astro3/200/200',
    status: 'busy'
  }
];
