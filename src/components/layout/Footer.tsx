import Link from 'next/link'
import Image from 'next/image'

export default function Footer({ locale }: { locale: string }) {
  const isJa = locale === 'ja'
  const isFr = locale === 'fr'

  return (
    <footer className="bg-ink text-ivory/65 pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-6">

        {/* ロゴ + 説明 */}
        <div className="mb-14 pb-14 border-b border-ivory/10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <Image
              src="/logo.png"
              alt="喜多の園"
              width={160}
              height={64}
              className="h-20 w-auto object-contain brightness-0 invert mb-5"
            />
            <p className="text-sm leading-relaxed max-w-sm">
              {isJa
                ? '長野県善光寺のほとりで、170年にわたり日本茶を作り続けています。一杯のお茶に、誠実な心を込めて。'
                : isFr
                ? 'Depuis 170 ans, nous élaborons le thé japonais au pied du temple Zenkoji à Nagano. Une tasse. Un cœur sincère.'
                : 'For 170 years, we have crafted Japanese tea at the foot of Zenkoji Temple in Nagano. One cup. One honest heart.'}
            </p>
          </div>
          {/* 言語切替 */}
          <div className="self-start md:self-end flex gap-2">
            {(['ja', 'en', 'fr'] as const).map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                className={`text-xs tracking-widest px-3 py-1.5 border transition-colors ${
                  locale === l
                    ? 'border-gold text-gold'
                    : 'border-ivory/30 text-ivory/50 hover:border-gold hover:text-gold'
                }`}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>

        {/* リンク群 */}
        <div className="grid sm:grid-cols-3 gap-10 mb-16">
          <div>
            <p className="text-ivory font-bold text-xs tracking-widest uppercase mb-5">
              {isJa ? 'サイトマップ' : isFr ? 'Navigation' : 'Pages'}
            </p>
            <ul className="space-y-2.5">
              {[
                { href: `/${locale}/about`, label: isJa ? '喜多の園について' : isFr ? 'À propos' : 'About' },
                { href: `/${locale}/about/history`, label: isJa ? '歴史年表' : isFr ? 'Histoire' : 'History' },
                { href: `/${locale}/tea`, label: isJa ? 'お茶のこと' : isFr ? 'Notre thé' : 'Our Tea' },
                { href: `/${locale}/products`, label: isJa ? '商品一覧' : isFr ? 'Produits' : 'Products' },
                { href: `/${locale}/shop`, label: isJa ? 'オンラインショップ' : isFr ? 'Boutique en ligne' : 'Online Shop' },
                { href: `/${locale}/stories/gift`, label: isJa ? 'ギフト特集' : isFr ? 'Cadeaux' : 'Gift' },
                { href: `/${locale}/contact`, label: isJa ? 'お問い合わせ' : isFr ? 'Contact' : 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-ivory font-bold text-xs tracking-widest uppercase mb-5">
              {isJa ? '店舗情報' : isFr ? 'Boutique' : 'Store'}
            </p>
            <address className="text-sm not-italic leading-7 text-ivory/65">
              {isJa ? (
                <>
                  〒380-0000<br />
                  長野県長野市<br />
                  善光寺下駅周辺<br />
                  <br />
                  <span className="text-ivory/50 text-xs">営業時間</span><br />
                  10:00〜18:00<br />
                  <span className="text-ivory/50 text-xs">定休日: 毎週水曜日</span>
                </>
              ) : isFr ? (
                <>
                  Quartier Zenkoji,<br />
                  Nagano, Japon<br />
                  <br />
                  <span className="text-ivory/50 text-xs">Horaires</span><br />
                  10h00 – 18h00<br />
                  <span className="text-ivory/50 text-xs">Fermé le mercredi</span>
                </>
              ) : (
                <>
                  Zenkoji Area,<br />
                  Nagano City, Japan<br />
                  <br />
                  <span className="text-ivory/50 text-xs">Hours</span><br />
                  10:00 – 18:00<br />
                  <span className="text-ivory/50 text-xs">Closed: Wednesdays</span>
                </>
              )}
            </address>
          </div>

          <div>
            <p className="text-ivory font-bold text-xs tracking-widest uppercase mb-5">
              {isJa ? 'オンラインストア' : isFr ? 'Boutique en ligne' : 'Online Store'}
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={`/${locale}/products`} className="hover:text-gold transition-colors">
                  {isJa ? '商品一覧' : isFr ? 'Produits' : 'Products'}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/shop`} className="hover:text-gold transition-colors">
                  {isJa ? '公式ショップ（購入）' : isFr ? 'Boutique officielle' : 'Official Shop'}
                </Link>
              </li>
              <li>
                <span className="text-ivory/40">楽天市場店 →</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ボトムバー */}
        <div className="border-t border-ivory/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-ivory/40">
          <p>© 2024 喜多の園 Kitano-en. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href={`/${locale}/privacy`} className="hover:text-gold transition-colors">
              {isJa ? 'プライバシーポリシー' : isFr ? 'Confidentialité' : 'Privacy Policy'}
            </Link>
            <Link href={`/${locale}/terms`} className="hover:text-gold transition-colors">
              {isJa ? '利用規約' : isFr ? "Conditions d'utilisation" : 'Terms of Use'}
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
