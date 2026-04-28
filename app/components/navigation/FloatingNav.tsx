'use client';

import { useState } from 'react';
import NavItem from './NavItem';
import InfinityLogo from './InfinityLogo';
import '@/app/styles/floatingNav.css';

type NavKey = 'closet' | 'search' | 'home' | 'profile';

const LEFT_ITEMS: { key: NavKey; label: string }[] = [
  { key: 'closet', label: 'Closet' },
  { key: 'search', label: 'Search' },
];

const RIGHT_ITEMS: { key: NavKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'profile', label: 'Profile' },
];

export default function FloatingNav() {
  const [active, setActive] = useState<NavKey>('home');

  return (
    <nav className="floating-nav" aria-label="Main navigation">
      {/* Left pill: Closet | Search */}
      <div className="nav-pill">
        <NavItem
          label="Closet"
          active={active === 'closet'}
          onClick={() => setActive('closet')}
        />
        <span className="nav-divider" aria-hidden="true" />
        <NavItem
          label="Search"
          active={active === 'search'}
          onClick={() => setActive('search')}
        />
      </div>

      {/* Center infinity button */}
      <InfinityLogo />

      {/* Right pill: Home | Profile */}
      <div className="nav-pill">
        <NavItem
          label="Home"
          active={active === 'home'}
          onClick={() => setActive('home')}
        />
        <span className="nav-divider" aria-hidden="true" />
        <NavItem
          label="Profile"
          active={active === 'profile'}
          onClick={() => setActive('profile')}
        />
      </div>
    </nav>
  );
}
