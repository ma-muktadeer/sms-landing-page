import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewChild, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'app-slide-logo-item',
  imports: [NgOptimizedImage],
  templateUrl: './slide-logo-item.html',
  styleUrl: './slide-logo-item.css',
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SlideLogoItem {
    @ViewChild('swiperRef') swiperRef!: ElementRef;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  cards = [
    { title: 'শিক্ষা ব্যবস্থাপনার সকল সমাধান', img: 'h-ss.webp' },
    { title: 'রকেটের গতিতে প্রতিষ্ঠান পরিচালনা', img: 'h-ss1.webp' },
    { title: 'ফি কালেকশন হবে ডিজিটাল', img: 'square .webp' },
    { title: 'আধুনিক ব্যবস্থাপনা',  img: 'fiss.webp' },
    { title: 'আধুনিক ব্যবস্থাপনা', img: 'h-ss1.webp'  },
  ];

}





