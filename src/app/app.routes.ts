import { Routes } from '@angular/router';

const META = (title: string, desc: string) => [
    { name: 'description', content: desc },
    { property: 'og:title', content: title },
    { property: 'og:description', content: desc },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: desc },
];

export const routes: Routes = [
    {
        path: '', loadComponent: () => import('./pages/home/home').then(m => m.Home), pathMatch: 'full',
        title: 'MentorERP — স্কুল, কলেজ ও মাদ্রাসা ম্যানেজমেন্ট সফটওয়্যার',
        data: { meta: META(
            'MentorERP — স্কুল, কলেজ ও মাদ্রাসা ম্যানেজমেন্ট সফটওয়্যার',
            'স্কুল, কলেজ ও মাদ্রাসার জন্য সম্পূর্ণ ডিজিটাল ম্যানেজমেন্ট সফটওয়্যার — ভর্তি, ফি কালেকশন, রেজাল্ট, এসএমএস ও একাউন্টিং এক প্ল্যাটফর্মে।'
        ) }
    },
    {
        path: 'future', loadComponent: () => import('./pages/future/future').then(m => m.Future), pathMatch: 'full',
        title: 'ভবিষ্যৎ ফিচারসমূহ - MentorERP',
        data: { meta: META(
            'ভবিষ্যৎ ফিচারসমূহ - MentorERP',
            'MentorERP-এর আসন্ন ও ভবিষ্যৎ ফিচারসমূহ দেখুন — আরও স্মার্ট, দ্রুত ও নির্ভরযোগ্য স্কুল ম্যানেজমেন্ট।'
        ) }
    },
    {
        path: 'why-eduman', loadComponent: () => import('./pages/why-eduman/why-eduman').then(m => m.WhyEduman), pathMatch: 'full',
        title: 'কেন MentorERP বেছে নেবেন? - MentorERP',
        data: { meta: META(
            'কেন MentorERP বেছে নেবেন? - MentorERP',
            'MentorERP কেন নির্ভরযোগ্য ও সেরা সলিউশন — ১০+ বছরের অভিজ্ঞতা, ৫০০০+ প্রতিষ্ঠান, ২৪/৭ সাপোর্ট।'
        ) }
    },
    {
        path: 'demo/video', loadComponent: () => import('./pages/demo-video/demo-video').then(m => m.DemoVideo), pathMatch: 'full',
        title: 'ডেমো ভিডিও - MentorERP',
        data: { meta: META(
            'ডেমো ভিডিও - MentorERP',
            'MentorERP সফটওয়্যারের টেকনিক্যাল ডেমো ভিডিও দেখুন — ফিচার ও ব্যবহার বিস্তারিত।'
        ) }
    },
    {
        path: 'graphical/view', loadComponent: () => import('./pages/graphical-view/graphical-view').then(m => m.GraphicalView), pathMatch: 'full',
        title: 'গ্রাফিক্যাল ভিউ - MentorERP',
        data: { meta: META(
            'গ্রাফিক্যাল ভিউ - MentorERP',
            'MentorERP-এর গ্রাফিক্যাল ড্যাশবোর্ড ও ভিজুয়াল রিপোর্টিং দেখুন।'
        ) }
    },
    {
        path: 'live-software', loadComponent: () => import('./pages/live-software/live-software').then(m => m.LiveSoftware), pathMatch: 'full',
        title: 'লাইভ সফটওয়্যার - MentorERP',
        data: { meta: META(
            'লাইভ সফটওয়্যার - MentorERP',
            'MentorERP লাইভ সফটওয়্যার অভিজ্ঞতা নিন — রিয়েল-টাইম স্কুল ম্যানেজমেন্ট।'
        ) }
    },
    {
        path: 'tutorial', loadComponent: () => import('./pages/tutorial/tutorial').then(m => m.Tutorial), pathMatch: 'full',
        title: 'টিউটোরিয়াল - MentorERP',
        data: { meta: META(
            'টিউটোরিয়াল - MentorERP',
            'MentorERP ব্যবহারের সহজ টিউটোরিয়াল — ধাপে ধাপে গাইড ও ভিডিও।'
        ) }
    },
    {
        path: 'pricing', loadComponent: () => import('./pages/price-list/price-list').then(m => m.PriceList), pathMatch: 'full',
        title: 'মূল্য তালিকা - MentorERP',
        data: { meta: META(
            'মূল্য তালিকা - MentorERP',
            'MentorERP-এর সাশ্রয়ী মূল্য প্যাকেজ (সিলভার/গোল্ড/প্লাটিনাম) — শিক্ষার্থী প্রতি মাত্র ১০-২৫ টাকা।'
        ) }
    },
    {
        path: 'blog', loadComponent: () => import('./pages/blog/blog').then(m => m.Blog), pathMatch: 'full',
        title: 'ব্লগ - MentorERP',
        data: { meta: META(
            'ব্লগ - MentorERP',
            'MentorERP ব্লগ — শিক্ষা প্রযুক্তি, স্কুল ম্যানেজমেন্ট টিপস ও সর্বশেষ আপডেট।'
        ) }
    },
    {
        path: 'support', loadComponent: () => import('./pages/support/support').then(m => m.Support), pathMatch: 'full',
        title: 'সাপোর্ট - MentorERP',
        data: { meta: META(
            'সাপোর্ট - MentorERP',
            'MentorERP ২৪/৭ কাস্টমার সাপোর্ট — সমস্যার দ্রুত সমাধান ও টিউটোরিয়াল।'
        ) }
    },
    {
        path: 'faq', loadComponent: () => import('./pages/faq-page/faq-page').then(m => m.FaqPage), pathMatch: 'full',
        title: 'সাধারণ জিজ্ঞাসা (FAQ) - MentorERP',
        data: { meta: META(
            'সাধারণ জিজ্ঞাসা (FAQ) - MentorERP',
            'MentorERP সম্পর্কে সাধারণ জিজ্ঞাসা ও উত্তর — ভর্তি, ফি, রেজাল্ট, এসএমএস ইত্যাদি।'
        ) }
    },
    {
        path: 'create', loadComponent: () => import('./pages/create/create/create').then(m => m.Create), pathMatch: 'full',
        title: 'অ্যাকাউন্ট তৈরি - MentorERP',
        data: { meta: META(
            'অ্যাকাউন্ট তৈরি - MentorERP',
            'MentorERP-এ নতুন অ্যাকাউন্ট তৈরি করুন এবং স্কুল ম্যানেজমেন্ট শুরু করুন।'
        ) }
    },
    { path: '**', redirectTo: '' }
];
