import { Component, signal, HostListener, ElementRef, inject } from '@angular/core';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { LOGIN_URL } from '../../core/app-links';

interface NavChild {
  label: string;
  link: string;
}

interface NavItem {
  label: string;
  link?: string;
  active: boolean;
  children?: NavChild[];
}

@Component({
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly loginUrl = LOGIN_URL;

  isDemoOpen = signal(false);
  isMobileMenuOpen = signal(false);

  navItems = signal<NavItem[]>([
    { label: 'হোম', link: '', active: true },
    { label: 'ফিচারস', link: '/future', active: false },
    { label: 'কেন মেন্টরইআরপি', link: '/why-eduman', active: false },
    {
      label: 'ডেমো',
      active: false,
      children: [
        { label: 'ভিডিও ডেমো', link: '/demo/video' },
        { label: 'গ্রাফিক্যাল ভিউ', link: '/graphical/view' },
        { label: 'লাইভ সফটওয়্যার', link: '/live-software' },
      ],
    },
    { label: 'টিউটোরিয়াল', link: '/tutorial', active: false },
    { label: 'মূল্য তালিকা', link: '/pricing', active: false },
    { label: 'ব্লগ', link: '/blog', active: false },
    { label: 'সাপোর্ট', link: '/support', active: false },
    { label: 'FAQ', link: '/faq', active: false },
    { label: 'Careers', link: '/create', active: false },
  ]);

  private el = inject(ElementRef<HTMLElement>);
  private router = inject(Router);

  constructor() {
    // রুট বদলালে অ্যাক্টিভ স্টেট ও খোলা মেনু দুটোই আপডেট হয়
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateActiveState();
        this.closeMenus();
      });

    this.updateActiveState();
  }

  updateActiveState() {
    const currentUrl = this.router.url.split(/[?#]/)[0];

    this.navItems.update((items) =>
      items.map((item) => {
        const isActive = item.children
          ? item.children.some((child) => child.link === currentUrl)
          : item.link === ''
            ? currentUrl === '/'
            : !!item.link && currentUrl.startsWith(item.link);

        return item.active === isActive ? item : { ...item, active: isActive };
      }),
    );
  }

  setActive() {
    this.closeMenus();
  }

  toggleDemo(event: Event) {
    event.stopPropagation();
    this.isDemoOpen.update((v) => !v);
  }

  onChildClick() {
    this.closeMenus();
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }

  closeMenus() {
    this.isDemoOpen.set(false);
    this.isMobileMenuOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onClick(event: Event) {
    if (!this.el.nativeElement.contains(event.target)) {
      this.closeMenus();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.closeMenus();
  }
}
