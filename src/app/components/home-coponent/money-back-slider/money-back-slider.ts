import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewChild, ElementRef } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'app-money-back-slider',
  imports: [NgOptimizedImage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './money-back-slider.html',
  styleUrl: './money-back-slider.css',
})
export class MoneyBackSlider {
  @ViewChild('swiperRef') swiperRef!: ElementRef;

  readonly cards = [
    { title: 'শিক্ষা ব্যবস্থাপনার সকল সমাধান', img: 'h-ss.webp' },
    { title: 'রকেটের গতিতে প্রতিষ্ঠান পরিচালনা', img: 'h-ss1.webp' },
    { title: 'ফি কালেকশন হবে ডিজিটাল', img: 'square .webp' },
    { title: 'আধুনিক ব্যবস্থাপনা', img: 'fiss.webp' },
    { title: 'আধুনিক ব্যবস্থাপনা', img: 'h-ss1.webp' },
  ];
}

