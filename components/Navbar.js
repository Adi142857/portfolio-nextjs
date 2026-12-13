import { useTheme } from './ThemeContext';
import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const [open, setOpen] = useState(false);

    const navItems = [
        { href: '#about', label: 'About' },
        { href: '#skills', label: 'Skills' },
        { href: '#experience', label: 'Experience' },
        { href: '#projects', label: 'Projects' },
        { href: '#profiles', label: 'Profiles' },
        { href: '#contact', label: 'Contact' },
    ];

    const toggleMenu = () => setOpen(prev => !prev);

    return (
        <header className="sticky top-0 z-50 backdrop-blur bg-white/70 dark:bg-black/60 border-b border-gray-200 dark:border-gray-800">
            <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3 md:py-4">
                <div className="flex items-center gap-4">
                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden text-2xl focus:outline-none"
                        onClick={toggleMenu}
                        aria-label="Toggle Navigation"
                        aria-expanded={open}
                        aria-controls="mobile-nav"
                    >
                        {open ? '✕' : '☰'}
                    </button>

                    <Link
                        href="/"
                        className="text-lg font-semibold whitespace-nowrap !text-gray-900 dark:!text-white hover:no-underline"
                    >
                        Aditya<span className="text-accent">.</span>
                    </Link>
                </div>

                {/* Desktop navigation */}
                <nav className="hidden md:flex gap-6 text-sm">
                    {navItems.map(item => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="relative font-medium text-gray-700 dark:text-gray-200 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full hover:text-accent"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Theme switcher */}
                <button
                    onClick={toggleTheme}
                    aria-label="Toggle Theme"
                    className="rounded border border-accent px-3 py-1 text-sm hover:bg-accent/10 transition ml-2"
                >
                    {theme === 'light' ? '🌙' : '☀️'}
                </button>
            </div>

            {/* Mobile dropdown menu */}
            {open && (
                <nav id="mobile-nav" className="md:hidden bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 px-4 py-4 space-y-3">
                    {navItems.map(item => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="block font-medium text-gray-700 dark:text-gray-200 hover:text-accent transition-colors"
                            onClick={() => setOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
            )}
        </header>
    );
};

export default Navbar; 