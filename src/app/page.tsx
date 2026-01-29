'use client'

import { useState } from 'react'

const PRODUCTS = [
  {
    id: 1,
    name: 'Premium Dark Chocolate 72%',
    category: 'Cacao',
    price: 12.99,
    image: '🍫',
    origin: 'Esmeraldas',
    artisan: 'Familia Zambrano',
    description: 'Single-origin Arriba Nacional cacao, hand-crafted in small batches.',
  },
  {
    id: 2,
    name: 'Authentic Panama Hat',
    category: 'Crafts',
    price: 89.00,
    image: '🎩',
    origin: 'Montecristi',
    artisan: 'Master Weaver José',
    description: 'Genuine toquilla straw hat, 3 months to weave. UNESCO heritage craft.',
  },
  {
    id: 3,
    name: 'Tagua Necklace Set',
    category: 'Jewelry',
    price: 34.99,
    image: '📿',
    origin: 'Cuenca',
    artisan: 'Artesanías María',
    description: 'Vegetable ivory jewelry. Eco-friendly, sustainable, unique.',
  },
  {
    id: 4,
    name: 'Single Origin Coffee',
    category: 'Coffee',
    price: 18.99,
    image: '☕',
    origin: 'Loja',
    artisan: 'Finca El Dorado',
    description: 'High-altitude Arabica beans, notes of chocolate and citrus.',
  },
  {
    id: 5,
    name: 'Alpaca Wool Scarf',
    category: 'Textiles',
    price: 45.00,
    image: '🧣',
    origin: 'Otavalo',
    artisan: 'Comunidad Imbabura',
    description: 'Hand-woven by indigenous artisans. Naturally dyed.',
  },
  {
    id: 6,
    name: 'Rose Petal Soap Set',
    category: 'Beauty',
    price: 24.99,
    image: '🌹',
    origin: 'Cayambe',
    artisan: 'Rosas del Ecuador',
    description: 'Made from world-famous Ecuadorian roses. 3-bar gift set.',
  },
]

const CATEGORIES = ['All', 'Cacao', 'Crafts', 'Jewelry', 'Coffee', 'Textiles', 'Beauty']

function ProductCard({ product }: { product: typeof PRODUCTS[0] }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100">
      <div className="aspect-square bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center text-7xl group-hover:scale-105 transition-transform duration-300">
        {product.image}
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
            {product.category}
          </span>
          <span className="text-xs text-stone-400">📍 {product.origin}</span>
        </div>
        <h3 className="font-semibold text-stone-800 mb-1">{product.name}</h3>
        <p className="text-sm text-stone-500 mb-3 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-stone-400">By {product.artisan}</p>
            <p className="text-lg font-bold text-stone-800">${product.price.toFixed(2)}</p>
          </div>
          <button className="px-4 py-2 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

function SubscriptionBox() {
  return (
    <div className="bg-gradient-to-br from-amber-600 to-orange-600 rounded-3xl p-8 md:p-12 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-6xl mb-4 block">📦</span>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Taste of Ecuador Box</h2>
        <p className="text-amber-100 text-lg mb-6">
          Monthly curated box of authentic Ecuadorian products. Chocolate, coffee, crafts & more — delivered to your door.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <div className="bg-white/20 backdrop-blur rounded-xl px-6 py-4">
            <p className="text-3xl font-bold">$49</p>
            <p className="text-amber-200 text-sm">/month</p>
          </div>
          <ul className="text-left text-sm space-y-1">
            <li>✓ 5-7 artisan products</li>
            <li>✓ Artisan story cards</li>
            <li>✓ Free shipping</li>
            <li>✓ Cancel anytime</li>
          </ul>
        </div>
        <button className="px-8 py-4 bg-white text-amber-700 font-semibold rounded-xl hover:bg-amber-50 transition-colors text-lg">
          Subscribe Now
        </button>
      </div>
    </div>
  )
}

function ArtisanStory() {
  return (
    <div className="bg-stone-50 rounded-3xl p-8 md:p-12">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <span className="text-xs font-semibold text-amber-600 uppercase tracking-wide">Featured Artisan</span>
          <h2 className="text-3xl font-bold text-stone-800 mt-2 mb-4">The Zambrano Family</h2>
          <p className="text-stone-600 mb-4">
            For three generations, the Zambrano family has cultivated cacao in the lush forests of Esmeraldas. 
            Their beans are processed using traditional methods passed down from their grandparents.
          </p>
          <p className="text-stone-600 mb-6">
            &quot;When you taste our chocolate, you taste our heritage. Every bar carries the story of our land.&quot;
          </p>
          <button className="text-amber-600 font-medium hover:text-amber-700">
            Read their story →
          </button>
        </div>
        <div className="aspect-video bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center text-8xl">
          🌿🍫👨‍👩‍👧‍👦
        </div>
      </div>
    </div>
  )
}

function EmailCapture() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="bg-stone-800 rounded-3xl p-8 md:p-12 text-center">
      <span className="text-5xl mb-4 block">🇪🇨</span>
      <h2 className="text-3xl font-bold text-white mb-4">Join the Ecuador Community</h2>
      <p className="text-stone-300 mb-6 max-w-xl mx-auto">
        Get early access to new products, artisan stories, and exclusive deals. Be the first to know when we launch.
      </p>
      {submitted ? (
        <div className="bg-green-500/20 border border-green-500/30 rounded-xl p-4 max-w-md mx-auto">
          <p className="text-green-400 font-medium">🎉 You&apos;re on the list! We&apos;ll be in touch soon.</p>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="flex-1 px-4 py-3 rounded-xl bg-stone-700 border border-stone-600 text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <button type="submit" className="px-6 py-3 bg-amber-600 text-white font-semibold rounded-xl hover:bg-amber-500 transition-colors whitespace-nowrap">
            Notify Me
          </button>
        </form>
      )}
    </div>
  )
}

export default function Home() {
  const [category, setCategory] = useState('All')
  const filtered = category === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === category)

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="bg-white border-b border-stone-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇪🇨</span>
              <span className="text-xl font-bold text-stone-800">EcuaGoods</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#products" className="text-stone-600 hover:text-stone-800 text-sm font-medium">Shop</a>
              <a href="#subscription" className="text-stone-600 hover:text-stone-800 text-sm font-medium">Subscription</a>
              <a href="#artisans" className="text-stone-600 hover:text-stone-800 text-sm font-medium">Artisans</a>
              <a href="#about" className="text-stone-600 hover:text-stone-800 text-sm font-medium">Our Story</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="text-stone-600 hover:text-stone-800">
                <span className="text-xl">🛒</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-semibold text-amber-700 bg-amber-100 px-3 py-1 rounded-full mb-4">
              🌎 Direct from Ecuador to You
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-stone-800 mb-6 leading-tight">
              Authentic Treasures from the Heart of Ecuador
            </h1>
            <p className="text-xl text-stone-600 mb-8">
              Premium cacao, handwoven crafts, and artisan goods — sourced directly from Ecuadorian families. 
              Every purchase supports local communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#products" className="px-8 py-4 bg-amber-600 text-white font-semibold rounded-xl hover:bg-amber-700 transition-colors text-center">
                Shop Now
              </a>
              <a href="#subscription" className="px-8 py-4 bg-white text-stone-800 font-semibold rounded-xl hover:bg-stone-50 transition-colors border border-stone-200 text-center">
                Try the Box — $49/mo
              </a>
            </div>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[200px] opacity-20 hidden lg:block">
            🍫☕🎩
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white border-y border-stone-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 text-center">
            <div>
              <p className="text-2xl font-bold text-stone-800">500+</p>
              <p className="text-sm text-stone-500">Artisan Families</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-stone-800">100%</p>
              <p className="text-sm text-stone-500">Authentic Ecuador</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-stone-800">🚚</p>
              <p className="text-sm text-stone-500">Free US Shipping $50+</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-stone-800">⭐ 4.9</p>
              <p className="text-sm text-stone-500">Customer Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">Shop Ecuador&apos;s Finest</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Handpicked products from Ecuador&apos;s best artisans. Each item tells a story.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === cat
                    ? 'bg-amber-600 text-white'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Subscription */}
      <section id="subscription" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SubscriptionBox />
        </div>
      </section>

      {/* Artisan Story */}
      <section id="artisans" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ArtisanStory />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">From Ecuador to Your Door</h2>
            <p className="text-stone-600">Direct trade. No middlemen. Real impact.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: '🌿', title: 'Sourced', desc: 'We partner directly with Ecuadorian artisan families' },
              { icon: '✅', title: 'Verified', desc: 'Every product is quality-checked in Ecuador' },
              { icon: '✈️', title: 'Shipped', desc: 'Exported legally with proper certifications' },
              { icon: '📦', title: 'Delivered', desc: 'From our US warehouse to your door in days' },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl mb-4">{step.icon}</div>
                <h3 className="font-semibold text-stone-800 mb-2">{step.title}</h3>
                <p className="text-sm text-stone-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Email Capture */}
      <section id="about" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <EmailCapture />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🇪🇨</span>
                <span className="text-xl font-bold text-white">EcuaGoods</span>
              </div>
              <p className="text-sm">Authentic Ecuadorian products, direct from artisan families to you.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Shop</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">All Products</a></li>
                <li><a href="#" className="hover:text-white">Cacao & Chocolate</a></li>
                <li><a href="#" className="hover:text-white">Crafts & Jewelry</a></li>
                <li><a href="#" className="hover:text-white">Subscription Box</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Our Story</a></li>
                <li><a href="#" className="hover:text-white">Meet the Artisans</a></li>
                <li><a href="#" className="hover:text-white">Sustainability</a></li>
                <li><a href="#" className="hover:text-white">Wholesale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Track Order</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm">© 2026 EcuaGoods. All rights reserved.</p>
            <p className="text-sm">Part of the <a href="https://ecuacasa.com" className="text-amber-500 hover:text-amber-400">Ecuador Ecosystem</a> 🇪🇨</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
