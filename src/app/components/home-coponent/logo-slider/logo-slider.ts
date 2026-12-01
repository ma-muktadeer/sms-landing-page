import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewChild, ElementRef, Inject, PLATFORM_ID, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'app-logo-slider',
  imports: [],
  templateUrl: './logo-slider.html',
  styleUrl: './logo-slider.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class LogoSlider {
  private readonly platformId = Inject(PLATFORM_ID);
  readonly isBrowser = computed(()=>isPlatformBrowser(this.platformId));
  @ViewChild('swiperRef') swiperRef!: ElementRef;

  // constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  slides = [
    { image: 'c1.webp', title: 'লোগো ১' },
    { image: 'c2.webp', title: 'লোগো ২' },
    { image: 'c3.webp', title: 'লোগো ৩' },
    { image: 'c4.webp', title: 'লোগো ৪' },
    { image: 'c5.webp', title: 'লোগো ৫' },
    { image: 'c6.webp', title: 'লোগো ৬' },
    { image: 'c7.webp', title: 'লোগো ৭' },
    { image: 'c8.webp', title: 'লোগো ৮' },
    { image: 'c9.webp', title: 'লোগো ৯' },
    { image: 'c10.webp', title: 'লোগো ১০' }
  ];


  goPrev() {
     if (this.swiperRef?.nativeElement?.swiper) {
      this.swiperRef.nativeElement.swiper.slidePrev();
    }
  }

  goNext() {
    if (this.swiperRef?.nativeElement?.swiper) {
      this.swiperRef.nativeElement.swiper.slideNext();
    }
  }
}