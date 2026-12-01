import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { register } from 'swiper/element/bundle';

register();

interface HeroSlide {
  image: string;
  alt: string;
}

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  host: { 'ngSkipHydration': '' },
})
export class Hero {
  readonly slides: HeroSlide[] = [
    { image: 'Ss-4.webp', alt: 'Software dashboard' },
    { image: 'Ss.webp', alt: 'Reports screen' },
    { image: 'Ss-2.webp', alt: 'Fee management screen' },
    { image: 'Sss.webp', alt: 'Exam management screen' },
  ];

  readonly heading = 'আপনার স্কুলকে করুন ডিজিটাল, আমাদের স্মার্ট সফটওয়্যারের মাধ্যমে';
  readonly subheading =
    'সহজেই স্টুডেন্ট ভর্তি, অনলাইন পেমেন্ট এবং স্কুলের যাবেতীয় কার্যক্রম পরিচালনা করুন।';
}
