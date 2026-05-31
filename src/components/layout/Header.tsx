'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function Header() {
  const params = useParams()
  const locale = params.locale as string
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isJa = locale === 'ja'
  const isFr = locale === 'fr'
  const navLinks = [
    { href: `/${locale}/about`, label: isJa ? '喜多の園について' : isFr ? 'À propos' : 'About' },
    { href: `/${locale}/tea`, label: isJa ? 'お茶のこと' : isFr ? 'Notre thé' : 'Our Tea' },
    { href: `/${locale}/products`, label: isJa ? '商品一覧' : isFr ? 'Produits' : 'Products' },
    { href: `/${locale}/shop`, label: isJa ? 'オンラインショップ' : isFr ? 'Boutique en ligne' : 'Online Shop' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ivory/95 backdrop-blur-sm shadow-sm' : 'bg-gradient-to-b from-ink/50 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href={`/${locale}`} className="flex items-center">
          <Image
            src="/logo.png"
            alt="喜多の園"
            width={120}
            height={48}
            className={`h-[66px] w-auto object-contain transition-all duration-300 ${scrolled ? '' : 'brightness-0 invert'}`}
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide hover:text-gold transition-colors ${
                scrolled ? 'text-ink' : 'text-ivory'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            {(['ja', 'en', 'fr'] as const).map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                className={`text-xs tracking-widest px-2 py-1 border transition-all ${
                  locale === l
                    ? 'border-gold text-gold'
                    : scrolled
                    ? 'border-ink/30 text-ink hover:border-gold hover:text-gold'
                    : 'border-ivory/40 text-ivory/70 hover:border-ivory hover:text-ivory'
                }`}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>

          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="メニュー"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`block w-6 h-px transition-all ${scrolled ? 'bg-ink' : 'bg-ivory'} ${
                  menuOpen && i === 0 ? 'rotate-45 translate-y-2.5' :
                  menuOpen && i === 1 ? 'opacity-0' :
                  menuOpen && i === 2 ? '-rotate-45 -translate-y-2.5' : ''
                }`}
              />
            ))}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-ivory border-t border-gold/20">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-6 py-4 text-ink border-b border-gold/10 hover:bg-gold/10"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
