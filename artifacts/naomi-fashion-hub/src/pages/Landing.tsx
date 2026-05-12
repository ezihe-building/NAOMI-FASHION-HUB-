import React, { memo } from 'react';
import { useLocation } from 'wouter';
import { Logo } from '../components/Logo';
import { MapPin, Phone, Mail, ChevronRight, Sparkles, Star, ShoppingBag } from 'lucide-react';

const STATS = [
  { value: '500+', label: 'Clothing Items' },
  { value: '50+', label: 'Top Brands' },
  { value: '8+', label: 'Categories' },
  { value: '100%', label: 'Style Guaranteed' },
];

const BRANDS = [
  'Gucci', 'Louis Vuitton', 'Prada', 'Chanel', 'Balenciaga',
  'Nike', 'Adidas', 'Off-White', 'Burberry', 'Versace',
  'Fruché', 'Clan Africa', 'Lisa Folawiyo', 'Andrea Iyamah', 'Orange Culture',
  'Zara', 'H&M', 'Supreme', 'Stone Island', 'Carhartt',
];

export default memo(function Landing() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-[#080808] text-white overflow-y-auto">

      {/* ── NAV ── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-black/60 backdrop-blur-xl border-b border-white/5">
        <Logo size="sm" />
        <button
          onClick={() => navigate('/shop')}
          className="flex items-center gap-2 px-5 py-2 rounded-full bg-primary text-black text-xs font-black uppercase tracking-widest hover:brightness-110 transition-all"
        >
          Browse Shop <ChevronRight size={14} />
        </button>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-6 py-20 text-center overflow-hidden">
        {/* Animated background rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full border border-cyan-500/10 animate-pulse" />
          <div className="absolute w-[400px] h-[400px] rounded-full border border-fuchsia-500/10 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute w-[200px] h-[200px] rounded-full border border-cyan-500/15 animate-pulse" style={{ animationDelay: '2s' }} />
        </div>
        {/* Glow blobs */}
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-fuchsia-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center gap-8 max-w-3xl mx-auto">
          <Logo size="lg" />

          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10">
            <Sparkles size={12} className="text-primary" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-primary uppercase">Nigeria's Premier Fashion Destination</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
            <span className="text-white">Style Beyond</span>
            <br />
            <span style={{ background: 'linear-gradient(135deg, #00ffff, #ff00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Imagination
            </span>
          </h1>

          <p className="text-white/50 text-base max-w-xl leading-relaxed">
            Discover over 500 handpicked clothing items from the world's most iconic brands — all in one beautifully curated platform built for fashion lovers across Nigeria.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigate('/shop')}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-black uppercase tracking-widest text-sm text-black hover:brightness-110 transition-all"
              style={{ background: 'linear-gradient(135deg, #00ffff, #ff00ff)' }}
            >
              <ShoppingBag size={16} /> Start Shopping
            </button>
            <a
              href="#about"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm text-white border border-white/15 hover:bg-white/5 transition-all"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="px-6 py-12 border-y border-white/5 bg-white/2">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-black" style={{ background: 'linear-gradient(135deg, #00ffff, #ff00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {s.value}
              </div>
              <div className="text-xs text-white/40 tracking-widest uppercase mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
            <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase">About Us</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
          </div>

          <h2 className="text-3xl font-black mb-8 text-white">
            About <span style={{ background: 'linear-gradient(135deg, #00ffff, #ff00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Naomi Fashion Hub</span>
          </h2>

          <div className="space-y-5 text-white/65 text-base leading-relaxed">
            <p>
              Welcome to <strong className="text-white">Naomi Fashion Hub</strong> — Nigeria's most exciting and forward-thinking digital fashion destination, crafted for the bold, the elegant, and the unapologetically style-conscious. Launched with a singular and powerful vision — <em className="text-primary italic">See It, Then Be It</em> — Naomi Fashion Hub bridges the gap between aspiration and reality, giving every fashion lover the ability to explore, curate, and visualize world-class style from the comfort of their screen.
            </p>

            <p>
              Naomi Fashion Hub was born out of a deep love for fashion and an even deeper belief that every Nigerian deserves access to the very best in global and local style. From the vibrant markets of Owerri to the high-end boutiques of Lagos and Abuja, fashion has always been at the heart of Nigerian culture and identity. We celebrate that spirit by bringing together the finest collection of clothing, footwear, and accessories — from beloved fast-fashion staples to iconic luxury pieces — all in one beautifully curated platform designed with the modern Nigerian shopper in mind.
            </p>

            <p>
              Our platform features over <strong className="text-white">500 carefully selected clothing items</strong> spanning every category you could dream of. Whether you are searching for the perfect Ankara dress for a traditional ceremony, a sleek and tailored suit for a boardroom presentation, a fresh pair of Nike Air Force 1s for everyday street style, or a statement designer handbag for that very special occasion — Naomi Fashion Hub has you completely covered. Every single item in our catalog has been chosen with discernment, quality, and style in mind.
            </p>

            <p>
              Browse through our <strong className="text-white">Fashion</strong> tab to discover our full catalog, thoughtfully organized by gender and category so you can find exactly what you are looking for without any hassle. Save your favourite pieces to your personal <strong className="text-white">Closet</strong> for easy access later, and use our unique clothing display feature to preview each item up close before making your selection. Our platform also supports color tinting so you can visualize how a piece would look in different shades, helping you make confident and informed style decisions.
            </p>

            <p>
              We carry an exceptional and diverse mix of brands that cater to every budget and style preference. On the luxury end, you will find timeless names such as <strong className="text-white">Gucci, Louis Vuitton, Chanel, Prada, Balenciaga, Dior, Versace</strong>, and <strong className="text-white">Valentino</strong>. For premium streetwear and contemporary fashion, we stock <strong className="text-white">Off-White, Supreme, Stone Island, Carhartt WIP</strong>, and <strong className="text-white">Palace</strong>. Our athletic selection includes industry giants like <strong className="text-white">Nike, Adidas, Puma, New Balance</strong>, and <strong className="text-white">Under Armour</strong>. For everyday affordable style, you will find your favourite fast-fashion brands including <strong className="text-white">Zara, H&M, ASOS, Uniqlo</strong>, and <strong className="text-white">Mango</strong>.
            </p>

            <p>
              Perhaps most importantly, we proudly celebrate <strong className="text-white">Nigerian fashion talent</strong>. Our catalog features pieces from some of Africa's most celebrated designers, including <strong className="text-white">Fruché, Clan Africa, Emmy Collins, Lisa Folawiyo, Andrea Iyamah, Orange Culture, Maki Oh</strong>, and <strong className="text-white">Kenneth Ize</strong>. These designers represent the very best of what Nigerian and African fashion has to offer, and we are honoured to showcase their extraordinary work alongside global luxury powerhouses.
            </p>

            <p>
              At Naomi Fashion Hub, we are committed to celebrating both global fashion trends and the unique richness of African style and culture. We firmly believe that fashion is not merely about clothes — it is a profound expression of identity, heritage, and personal confidence. Every item in our catalog is selected with care and intentionality, and we are continuously expanding and updating our collection to reflect the very latest developments in fashion across the globe and across the continent.
            </p>

            <p>
              Whether you are dressing for the vibrant streets of Owerri, a high-profile runway event in Lagos, a corporate summit in Abuja, or a luxury international gala, <strong className="text-white">Naomi Fashion Hub</strong> is your trusted style partner every step of the way. We invite you to experience the future of Nigerian fashion retail — explore our collection, find your style, and remember: <em className="text-primary">See It, Then Be It.</em>
            </p>
          </div>
        </div>
      </section>

      {/* ── BRANDS MARQUEE ── */}
      <section className="py-10 border-y border-white/5 overflow-hidden bg-white/2">
        <div className="flex items-center gap-8 whitespace-nowrap" style={{ animation: 'marquee 25s linear infinite' }}>
          {[...BRANDS, ...BRANDS].map((brand, i) => (
            <span key={i} className="text-white/25 text-sm font-bold uppercase tracking-widest flex-shrink-0 flex items-center gap-4">
              {brand}
              <span className="text-white/10">·</span>
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* ── CONTACT ── */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
            <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase">Contact</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
          </div>

          <h2 className="text-3xl font-black mb-10 text-white">Get In Touch</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-white/8 bg-white/3 flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-white/40 tracking-[0.2em] uppercase mb-1">Address</p>
                <p className="text-sm font-semibold text-white leading-relaxed">Mpama Egbu<br />Owerri North LGA</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-white/8 bg-white/3 flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-white/40 tracking-[0.2em] uppercase mb-1">Phone</p>
                <a href="tel:08163002468" className="text-sm font-semibold text-white hover:text-primary transition-colors">
                  08163002468
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-white/8 bg-white/3 flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-white/40 tracking-[0.2em] uppercase mb-1">Email</p>
                <a href="mailto:ogueriamarachi0@gmail.com" className="text-xs font-semibold text-white hover:text-primary transition-colors break-all">
                  ogueriamarachi0@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <button
              onClick={() => navigate('/shop')}
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm text-black hover:brightness-110 transition-all"
              style={{ background: 'linear-gradient(135deg, #00ffff, #ff00ff)' }}
            >
              <ShoppingBag size={18} /> Enter Fashion Hub
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="px-6 py-12 border-t border-white/5 text-center">
        <Logo size="sm" className="mx-auto mb-6" />
        <p className="text-white/20 text-xs tracking-widest uppercase mb-2">
          © 2025 Naomi Fashion Hub · All Rights Reserved
        </p>
        <p className="text-white/40 text-[11px] tracking-[0.3em] uppercase mt-4">
          Mpama Egbu, Owerri North LGA &nbsp;·&nbsp; 08163002468 &nbsp;·&nbsp; ogueriamarachi0@gmail.com
        </p>
        <div className="mt-8 pt-8 border-t border-white/5">
          <p className="text-white/25 text-xs tracking-[0.35em] uppercase font-medium">
            Created by <span className="text-primary/60 font-black">Ezihe</span>
          </p>
        </div>
      </footer>
    </div>
  );
});
