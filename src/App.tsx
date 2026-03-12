import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  CreditCard,
  Facebook,
  Filter,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
} from 'lucide-react'

type Category = 'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets'
type Page = 'home' | 'shop' | 'product' | 'about' | 'collections' | 'blog' | 'contact' | 'cart'

type Product = {
  id: number
  name: string
  category: Category
  price: number
  originalPrice: number
  rating: number
  reviews: number
  image: string
  badge?: string
  description: string
  material: string
  gemstone: string
  featured?: boolean
  bestSeller?: boolean
  collection: string
}

type Review = {
  name: string
  title: string
  quote: string
  rating: number
}

type Article = {
  title: string
  excerpt: string
  category: string
  readTime: string
}

const products: Product[] = [
  {
    id: 1,
    name: 'Auric Halo Ring',
    category: 'Rings',
    price: 1480,
    originalPrice: 1720,
    rating: 5,
    reviews: 124,
    image: '/images/ring.jpg',
    badge: 'Best Seller',
    description: 'A sculpted 18k gold ring set with brilliant-cut stones for effortless day-to-evening elegance.',
    material: '18k Gold Vermeil',
    gemstone: 'Lab Diamond',
    featured: true,
    bestSeller: true,
    collection: 'Signature Gold',
  },
  {
    id: 2,
    name: 'Celeste Drop Necklace',
    category: 'Necklaces',
    price: 2290,
    originalPrice: 2590,
    rating: 5,
    reviews: 98,
    image: '/images/necklace.jpg',
    badge: 'New Arrival',
    description: 'A refined necklace with luminous stones and a graceful drop silhouette designed to frame the neckline.',
    material: '18k Solid Gold',
    gemstone: 'Diamond',
    featured: true,
    bestSeller: true,
    collection: 'Diamond Atelier',
  },
  {
    id: 3,
    name: 'Noir Star Earrings',
    category: 'Earrings',
    price: 1180,
    originalPrice: 1360,
    rating: 4.8,
    reviews: 73,
    image: '/images/earrings.jpg',
    badge: 'Limited',
    description: 'Light-catching earrings with a modern celestial motif and elegant polished finish.',
    material: 'Gold Plated Sterling Silver',
    gemstone: 'White Sapphire',
    featured: true,
    collection: 'Midnight Edit',
  },
  {
    id: 4,
    name: 'Lustre Cuff Bracelet',
    category: 'Bracelets',
    price: 1640,
    originalPrice: 1890,
    rating: 4.9,
    reviews: 81,
    image: '/images/bracelet.jpg',
    description: 'A sleek open cuff with polished contours that layers beautifully or stands alone.',
    material: '18k Gold Vermeil',
    gemstone: 'None',
    featured: true,
    bestSeller: true,
    collection: 'Modern Heirlooms',
  },
  {
    id: 5,
    name: 'Eclipse Band',
    category: 'Rings',
    price: 1320,
    originalPrice: 1490,
    rating: 4.7,
    reviews: 52,
    image: '/images/ring.jpg',
    description: 'Minimal yet striking band with a softly curved profile and mirror finish.',
    material: '14k Gold',
    gemstone: 'Black Spinel',
    bestSeller: true,
    collection: 'Midnight Edit',
  },
  {
    id: 6,
    name: 'Pearl Veil Necklace',
    category: 'Necklaces',
    price: 1970,
    originalPrice: 2180,
    rating: 4.9,
    reviews: 64,
    image: '/images/necklace.jpg',
    description: 'A contemporary pearl necklace balancing softness and sculptural luxury.',
    material: '18k Gold',
    gemstone: 'Freshwater Pearl',
    collection: 'Bridal Reverie',
  },
  {
    id: 7,
    name: 'Solstice Hoops',
    category: 'Earrings',
    price: 960,
    originalPrice: 1120,
    rating: 4.8,
    reviews: 88,
    image: '/images/earrings.jpg',
    description: 'Statement hoops with refined proportions for a timeless finishing touch.',
    material: 'Gold Vermeil',
    gemstone: 'Pavé Crystal',
    collection: 'Signature Gold',
  },
  {
    id: 8,
    name: 'Muse Chain Bracelet',
    category: 'Bracelets',
    price: 1240,
    originalPrice: 1410,
    rating: 4.6,
    reviews: 41,
    image: '/images/bracelet.jpg',
    description: 'A fluid chain bracelet crafted for modern layering and everyday polish.',
    material: '18k Gold Plated',
    gemstone: 'None',
    collection: 'Modern Heirlooms',
  },
]

const testimonials: Review[] = [
  {
    name: 'Amelia Hart',
    title: 'Bride & Collector',
    quote: 'Every piece feels couture. The packaging, the finish, and the sparkle all exceeded expectations.',
    rating: 5,
  },
  {
    name: 'Sophia Laurent',
    title: 'Fashion Director',
    quote: 'The site feels as luxurious as the jewellery itself. Shopping was seamless and beautifully curated.',
    rating: 5,
  },
  {
    name: 'Nina Vale',
    title: 'Returning Client',
    quote: 'I bought a necklace for an anniversary gift and ended up ordering matching earrings the same week.',
    rating: 5,
  },
]

const articles: Article[] = [
  {
    title: 'How to Build a Timeless Jewellery Capsule',
    excerpt: 'Discover the four investment pieces that create a versatile, elegant collection for every occasion.',
    category: 'Style Guide',
    readTime: '5 min read',
  },
  {
    title: 'The Craft Behind Our Diamond Atelier Line',
    excerpt: 'A look into our sourcing, stone selection, and finishing process for modern heirloom pieces.',
    category: 'Behind the Brand',
    readTime: '4 min read',
  },
  {
    title: 'Caring for Gold, Pearls, and Precious Stones',
    excerpt: 'Expert maintenance rituals to preserve brilliance, luster, and longevity across your collection.',
    category: 'Jewellery Care',
    readTime: '6 min read',
  },
]

const instagramImages = ['/images/insta1.jpg', '/images/insta2.jpg', '/images/insta3.jpg', '/images/insta4.jpg']
const navItems: { id: Page; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'collections', label: 'Collections' },
  { id: 'about', label: 'About' },
  { id: 'blog', label: 'Journal' },
  { id: 'contact', label: 'Contact' },
  { id: 'cart', label: 'Cart' },
]

const currency = (value: number) => `$${value.toLocaleString()}`

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [selectedProductId, setSelectedProductId] = useState<number>(2)
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All')
  const [wishlist, setWishlist] = useState<number[]>([2, 4])
  const [cart, setCart] = useState<{ id: number; quantity: number }[]>([{ id: 2, quantity: 1 }])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [heroIndex, setHeroIndex] = useState(0)
  const [newsletterEmail, setNewsletterEmail] = useState('')

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((value) => (value + 1) % 3)
    }, 4200)

    return () => window.clearInterval(timer)
  }, [])

  const selectedProduct = products.find((product) => product.id === selectedProductId) ?? products[0]
  const featuredProducts = products.filter((product) => product.featured)
  const bestSellers = products.filter((product) => product.bestSeller)
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter((product) => product.category === selectedCategory)

  const cartItems = useMemo(
    () => cart.map((item) => ({ ...item, product: products.find((product) => product.id === item.id)! })),
    [cart],
  )

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const shipping = subtotal > 0 ? 35 : 0
  const total = subtotal + shipping

  const goToPage = (page: Page) => {
    setCurrentPage(page)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openProduct = (id: number) => {
    setSelectedProductId(id)
    setCurrentPage('product')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleWishlist = (id: number) => {
    setWishlist((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  const addToCart = (id: number) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === id)
      if (existing) {
        return current.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...current, { id, quantity: 1 }]
    })
  }

  const updateQuantity = (id: number, amount: number) => {
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(0, item.quantity + amount) } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const ProductCard = ({ product }: { product: Product }) => {
    const isWishlisted = wishlist.includes(product.id)

    return (
      <motion.article
        layout
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.35 }}
        className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-sm"
      >
        <div className="relative overflow-hidden">
          {product.badge && (
            <span className="absolute left-4 top-4 z-10 rounded-full border border-[#d4af37]/40 bg-black/80 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-[#f3d27a]">
              {product.badge}
            </span>
          )}
          <button
            onClick={() => toggleWishlist(product.id)}
            className="absolute right-4 top-4 z-10 rounded-full border border-white/15 bg-black/65 p-2 text-white transition hover:border-[#d4af37] hover:text-[#d4af37]"
            aria-label="Toggle wishlist"
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-[#d4af37] text-[#d4af37]' : ''}`} />
          </button>
          <button onClick={() => openProduct(product.id)} className="block w-full text-left">
            <img
              src={product.image}
              alt={product.name}
              className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </button>
        </div>
        <div className="space-y-4 p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#c6a75a]">{product.category}</p>
              <h3 className="mt-2 font-serif text-2xl text-white">{product.name}</h3>
            </div>
            <div className="text-right">
              <p className="font-serif text-xl text-[#f6df9c]">{currency(product.price)}</p>
              <p className="text-sm text-white/35 line-through">{currency(product.originalPrice)}</p>
            </div>
          </div>
          <p className="text-sm leading-7 text-white/65">{product.description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-white/70">
              <Star className="h-4 w-4 fill-[#d4af37] text-[#d4af37]" />
              {product.rating} <span className="text-white/35">({product.reviews})</span>
            </div>
            <button
              onClick={() => addToCart(product.id)}
              className="rounded-full border border-[#d4af37]/40 px-4 py-2 text-sm font-medium text-[#f6df9c] transition hover:bg-[#d4af37] hover:text-black"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </motion.article>
    )
  }

  const SectionHeading = ({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) => (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs uppercase tracking-[0.45em] text-[#cba74d]">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-white/65 sm:text-lg">{text}</p>
    </div>
  )

  const renderHome = () => (
    <div>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.22),_transparent_35%),linear-gradient(180deg,rgba(0,0,0,0.5),rgba(0,0,0,0.85))]" />
        <img src="/images/hero-jewellery.jpg" alt="Luxury jewellery" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs uppercase tracking-[0.5em] text-[#f3d27a]"
            >
              Fine Jewellery Maison
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="mt-6 max-w-3xl font-serif text-5xl leading-tight text-white sm:text-6xl lg:text-7xl"
            >
              Timeless Jewellery Collection
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mt-6 max-w-2xl text-lg leading-8 text-white/75"
            >
              Discover sculpted gold, luminous diamonds, and heirloom-inspired pieces curated for modern elegance.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <button
                onClick={() => goToPage('shop')}
                className="rounded-full bg-[#d4af37] px-7 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-black transition hover:bg-[#f1d47a]"
              >
                Shop Collection
              </button>
              <button
                onClick={() => goToPage('collections')}
                className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:border-[#d4af37] hover:text-[#f3d27a]"
              >
                Explore Collections
              </button>
            </motion.div>
            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 rounded-[28px] border border-white/10 bg-black/35 p-5 backdrop-blur-md">
              {[
                ['Certified Craft', 'Hand-finished luxury'],
                ['Free Insured Shipping', 'On all orders over $500'],
                ['30-Day Returns', 'Elegant exchanges made easy'],
              ].map(([title, subtitle]) => (
                <div key={title}>
                  <p className="font-serif text-lg text-white">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/55">{subtitle}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="justify-self-end rounded-[32px] border border-white/10 bg-black/45 p-6 backdrop-blur-xl"
          >
            <p className="text-xs uppercase tracking-[0.35em] text-[#cba74d]">Featured Edit</p>
            <AnimatePresence mode="wait">
              <motion.div
                key={heroIndex}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="mt-5 w-full max-w-sm"
              >
                <img
                  src={featuredProducts[heroIndex].image}
                  alt={featuredProducts[heroIndex].name}
                  className="h-[420px] w-full rounded-[28px] object-cover"
                />
                <div className="mt-5 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-3xl text-white">{featuredProducts[heroIndex].name}</h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.3em] text-white/45">
                      {featuredProducts[heroIndex].collection}
                    </p>
                  </div>
                  <button
                    onClick={() => openProduct(featuredProducts[heroIndex].id)}
                    className="rounded-full border border-[#d4af37]/50 p-3 text-[#f3d27a] transition hover:bg-[#d4af37] hover:text-black"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeading
          eyebrow="Curated Highlights"
          title="Featured Products Carousel"
          text="A refined selection of signature pieces designed to elevate everyday styling and special occasions alike."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading
            eyebrow="Shop by Category"
            title="Jewellery for Every Signature Look"
            text="Explore finely crafted rings, necklaces, earrings, and bracelets in a clean luxury presentation."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {(['Rings', 'Necklaces', 'Earrings', 'Bracelets'] as Category[]).map((category, index) => {
              const image = products.find((product) => product.category === category)?.image ?? '/images/ring.jpg'
              return (
                <motion.button
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  onClick={() => {
                    setSelectedCategory(category)
                    goToPage('shop')
                  }}
                  className="group relative overflow-hidden rounded-[28px] border border-white/10 text-left"
                >
                  <img src={image} alt={category} className="h-96 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-xs uppercase tracking-[0.35em] text-[#f3d27a]">Collection</p>
                    <div className="mt-3 flex items-center justify-between">
                      <h3 className="font-serif text-3xl text-white">{category}</h3>
                      <ArrowRight className="h-5 w-5 text-white transition group-hover:text-[#f3d27a]" />
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeading
          eyebrow="Most Loved"
          title="Best Selling Products"
          text="Client favorites chosen for their brilliance, versatility, and exceptional craftsmanship."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="relative overflow-hidden rounded-[36px] border border-[#d4af37]/20 bg-[#0f0f0f]">
          <img src="/images/offer.jpg" alt="Special offer" className="absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
          <div className="relative grid gap-8 px-8 py-14 lg:grid-cols-[1fr_auto] lg:px-14 lg:py-18">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-[#f3d27a]">Exclusive Offer</p>
              <h2 className="mt-4 max-w-2xl font-serif text-4xl text-white sm:text-5xl">
                Enjoy 20% Off Bridal & Occasion Jewellery This Week
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
                Celebrate life’s most meaningful moments with luminous pieces from our Bridal Reverie collection.
              </p>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => goToPage('shop')}
                className="rounded-full bg-[#d4af37] px-7 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-black transition hover:bg-[#f1d47a]"
              >
                Claim Offer
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading
            eyebrow="Client Love"
            title="Testimonials from Our Community"
            text="A premium experience from discovery to delivery, designed to inspire confidence and delight."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <motion.article
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-[28px] border border-white/10 bg-black/30 p-8"
              >
                <div className="flex gap-1 text-[#d4af37]">
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-6 text-lg leading-8 text-white/75">“{testimonial.quote}”</p>
                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="font-serif text-2xl text-white">{testimonial.name}</p>
                  <p className="mt-1 text-sm uppercase tracking-[0.3em] text-white/45">{testimonial.title}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeading
          eyebrow="@MaisonAurum"
          title="Instagram Gallery"
          text="A visual diary of precious details, editorial styling, and everyday luxury moments."
        />
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {instagramImages.map((image, index) => (
            <motion.div
              key={image}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-[24px]"
            >
              <img src={image} alt={`Instagram ${index + 1}`} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/45">
                <Instagram className="h-8 w-8 text-white opacity-0 transition group-hover:opacity-100" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24 lg:px-8">
        <div className="rounded-[32px] border border-white/10 bg-white/[0.03] px-8 py-14 text-center backdrop-blur-sm">
          <p className="text-xs uppercase tracking-[0.4em] text-[#cba74d]">Private Access</p>
          <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">Join Our Newsletter</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/65">
            Receive first access to limited drops, styling notes, and members-only offers.
          </p>
          <div className="mx-auto mt-8 flex max-w-xl flex-col gap-4 sm:flex-row">
            <input
              value={newsletterEmail}
              onChange={(event) => setNewsletterEmail(event.target.value)}
              placeholder="Enter your email"
              className="h-14 flex-1 rounded-full border border-white/10 bg-black/40 px-6 text-white outline-none placeholder:text-white/35 focus:border-[#d4af37]"
            />
            <button className="h-14 rounded-full bg-[#d4af37] px-8 text-sm font-semibold uppercase tracking-[0.25em] text-black transition hover:bg-[#f1d47a]">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )

  const renderShop = () => (
    <div className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-[#cba74d]">Shop Jewellery</p>
          <h1 className="mt-4 font-serif text-5xl text-white">Luxury Product Catalogue</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/65">
            Filter by category, save favorites to your wishlist, and discover elevated essentials crafted for modern luxury.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {(['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'] as const).map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border px-5 py-2 text-sm uppercase tracking-[0.25em] transition ${
                selectedCategory === category
                  ? 'border-[#d4af37] bg-[#d4af37] text-black'
                  : 'border-white/10 text-white/70 hover:border-[#d4af37] hover:text-[#f3d27a]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center gap-3 text-white">
            <Filter className="h-5 w-5 text-[#d4af37]" />
            <h2 className="font-serif text-2xl">Filters</h2>
          </div>
          <div className="mt-8 space-y-8 text-sm text-white/70">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#cba74d]">Categories</p>
              <div className="mt-4 space-y-3">
                {(['Rings', 'Necklaces', 'Earrings', 'Bracelets'] as Category[]).map((category) => (
                  <label key={category} className="flex items-center justify-between rounded-full border border-white/8 px-4 py-3">
                    <span>{category}</span>
                    <input
                      type="radio"
                      checked={selectedCategory === category}
                      onChange={() => setSelectedCategory(category)}
                    />
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#cba74d]">Why Shop With Us</p>
              <div className="mt-4 space-y-3">
                {['Certified materials', 'Insured global shipping', 'Luxury gift packaging'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-[#d4af37]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-6 flex items-center justify-between rounded-[24px] border border-white/10 bg-black/25 px-5 py-4 text-sm text-white/65">
            <p>{filteredProducts.length} products available</p>
            <p>SEO-ready luxury catalogue layout</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const renderProduct = () => {
    const relatedProducts = products.filter((product) => product.id !== selectedProduct.id).slice(0, 3)
    const discount = Math.round(((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100)

    return (
      <div className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-5">
            <div className="group overflow-hidden rounded-[34px] border border-white/10 bg-white">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="h-[620px] w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[selectedProduct.image, '/images/insta2.jpg', '/images/insta4.jpg'].map((image) => (
                <button key={image} className="overflow-hidden rounded-[22px] border border-white/10">
                  <img src={image} alt="Product detail" className="h-32 w-full object-cover transition hover:scale-105" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-[#cba74d]">{selectedProduct.collection}</p>
            <h1 className="mt-4 font-serif text-5xl text-white">{selectedProduct.name}</h1>
            <div className="mt-5 flex items-center gap-3 text-sm text-white/65">
              <div className="flex items-center gap-1 text-[#d4af37]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span>{selectedProduct.rating} rating</span>
              <span>•</span>
              <span>{selectedProduct.reviews} verified reviews</span>
            </div>
            <div className="mt-8 flex items-end gap-4">
              <p className="font-serif text-4xl text-[#f6df9c]">{currency(selectedProduct.price)}</p>
              <p className="text-xl text-white/35 line-through">{currency(selectedProduct.originalPrice)}</p>
              <span className="rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-[#f3d27a]">
                Save {discount}%
              </span>
            </div>
            <p className="mt-8 text-lg leading-8 text-white/70">{selectedProduct.description}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-[#cba74d]">Material</p>
                <p className="mt-3 font-serif text-2xl text-white">{selectedProduct.material}</p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-[#cba74d]">Gemstone</p>
                <p className="mt-3 font-serif text-2xl text-white">{selectedProduct.gemstone}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => addToCart(selectedProduct.id)}
                className="rounded-full bg-[#d4af37] px-8 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-black transition hover:bg-[#f1d47a]"
              >
                Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(selectedProduct.id)}
                className="rounded-full border border-white/15 px-8 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:border-[#d4af37] hover:text-[#f3d27a]"
              >
                Add to Wishlist
              </button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: ShieldCheck, title: 'Secure Checkout' },
                { icon: Truck, title: 'Insured Delivery' },
                { icon: CreditCard, title: 'Flexible Payments' },
              ].map(({ icon: Icon, title }) => (
                <div key={title} className="rounded-[22px] border border-white/10 bg-black/25 p-5 text-center">
                  <Icon className="mx-auto h-5 w-5 text-[#d4af37]" />
                  <p className="mt-3 text-sm uppercase tracking-[0.25em] text-white/70">{title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-18 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-white/10 bg-white/[0.03] p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-[#cba74d]">Customer Reviews</p>
            <div className="mt-6 space-y-6">
              {testimonials.slice(0, 2).map((review) => (
                <div key={review.name} className="border-b border-white/10 pb-6 last:border-b-0 last:pb-0">
                  <div className="flex gap-1 text-[#d4af37]">
                    {Array.from({ length: review.rating }).map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-white/70">{review.quote}</p>
                  <p className="mt-4 font-serif text-2xl text-white">{review.name}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Complete the Look"
              title="Related Products"
              text="Pair your chosen piece with complementary designs from our curated luxury edit."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const renderAbout = () => (
    <div className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <img src="/images/about.jpg" alt="Jewellery atelier" className="h-full min-h-[520px] w-full rounded-[34px] object-cover" />
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-[#cba74d]">About Maison Aurum</p>
          <h1 className="mt-4 font-serif text-5xl text-white">Crafted with Intention, Worn for a Lifetime</h1>
          <p className="mt-6 text-lg leading-8 text-white/70">
            Maison Aurum is an online jewellery house devoted to clean silhouettes, exceptional materials, and modern heirloom design. Each piece is developed with a balance of artistry and wearability for a refined everyday ritual.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {[
              ['Ethically sourced stones', 'Selected for brilliance and integrity.'],
              ['Hand-finished details', 'Polished and inspected by skilled artisans.'],
              ['Luxury packaging', 'Presentation designed for gifting and keepsake storage.'],
              ['Global clientele', 'Trusted by customers seeking premium design worldwide.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                <p className="font-serif text-2xl text-white">{title}</p>
                <p className="mt-3 text-sm leading-7 text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const renderCollections = () => (
    <div className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
      <SectionHeading
        eyebrow="Collection Stories"
        title="Curated Luxury Collections"
        text="From bridal luminosity to bold evening statements, discover premium edits tailored to every mood and milestone."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {[
          ['Signature Gold', '/images/ring.jpg', 'Polished essentials designed for everyday sophistication.'],
          ['Diamond Atelier', '/images/necklace.jpg', 'Brilliant silhouettes crafted for elevated occasions.'],
          ['Midnight Edit', '/images/earrings.jpg', 'A darker, moodier interpretation of modern glamour.'],
        ].map(([title, image, text]) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03]"
          >
            <img src={image} alt={title} className="h-96 w-full object-cover" />
            <div className="p-8">
              <p className="text-xs uppercase tracking-[0.35em] text-[#cba74d]">Collection</p>
              <h2 className="mt-4 font-serif text-3xl text-white">{title}</h2>
              <p className="mt-4 text-white/65">{text}</p>
              <button onClick={() => goToPage('shop')} className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-[#f3d27a]">
                Explore <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )

  const renderBlog = () => (
    <div className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
      <SectionHeading
        eyebrow="Editorial Journal"
        title="Blog & Articles"
        text="Luxury styling notes, care advice, and brand stories presented in a clean, SEO-friendly editorial layout."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {articles.map((article, index) => (
          <motion.article
            key={article.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8"
          >
            <p className="text-xs uppercase tracking-[0.35em] text-[#cba74d]">{article.category}</p>
            <h2 className="mt-4 font-serif text-3xl text-white">{article.title}</h2>
            <p className="mt-5 text-white/65">{article.excerpt}</p>
            <div className="mt-8 flex items-center justify-between text-sm uppercase tracking-[0.25em] text-white/40">
              <span>{article.readTime}</span>
              <span>Read More</span>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )

  const renderContact = () => (
    <div className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[30px] border border-white/10 bg-white/[0.03] p-8">
          <p className="text-xs uppercase tracking-[0.4em] text-[#cba74d]">Contact Us</p>
          <h1 className="mt-4 font-serif text-5xl text-white">Concierge Support for Every Order</h1>
          <div className="mt-8 space-y-5 text-white/70">
            <div className="flex items-center gap-4"><Phone className="h-5 w-5 text-[#d4af37]" /> +1 (800) 555-0118</div>
            <div className="flex items-center gap-4"><Mail className="h-5 w-5 text-[#d4af37]" /> concierge@maisonaurum.com</div>
            <div className="flex items-center gap-4"><MapPin className="h-5 w-5 text-[#d4af37]" /> Fifth Avenue, New York, NY</div>
          </div>
          <div className="mt-10 rounded-[24px] border border-white/10 bg-black/25 p-6">
            <p className="font-serif text-2xl text-white">Store Hours</p>
            <p className="mt-3 text-white/65">Mon–Fri: 9am–7pm · Sat: 10am–6pm · Sun: Private appointments</p>
          </div>
        </div>
        <form className="rounded-[30px] border border-white/10 bg-black/25 p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <input className="h-14 rounded-full border border-white/10 bg-black/40 px-5 text-white outline-none" placeholder="First name" />
            <input className="h-14 rounded-full border border-white/10 bg-black/40 px-5 text-white outline-none" placeholder="Last name" />
            <input className="h-14 rounded-full border border-white/10 bg-black/40 px-5 text-white outline-none sm:col-span-2" placeholder="Email address" />
            <input className="h-14 rounded-full border border-white/10 bg-black/40 px-5 text-white outline-none sm:col-span-2" placeholder="Subject" />
            <textarea className="min-h-40 rounded-[24px] border border-white/10 bg-black/40 px-5 py-4 text-white outline-none sm:col-span-2" placeholder="How can we help?" />
          </div>
          <button className="mt-6 rounded-full bg-[#d4af37] px-8 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-black transition hover:bg-[#f1d47a]">
            Send Message
          </button>
        </form>
      </div>
    </div>
  )

  const renderCart = () => (
    <div className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-[#cba74d]">Cart & Checkout</p>
          <h1 className="mt-4 font-serif text-5xl text-white">Secure Luxury Checkout</h1>
          <div className="mt-10 space-y-5">
            {cartItems.map((item) => (
              <div key={item.id} className="flex flex-col gap-5 rounded-[28px] border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center">
                <img src={item.product.image} alt={item.product.name} className="h-28 w-28 rounded-[20px] object-cover" />
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#cba74d]">{item.product.category}</p>
                  <h2 className="mt-2 font-serif text-2xl text-white">{item.product.name}</h2>
                  <p className="mt-2 text-white/60">{currency(item.product.price)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateQuantity(item.id, -1)} className="h-10 w-10 rounded-full border border-white/10 text-white">-</button>
                  <span className="w-8 text-center text-white">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="h-10 w-10 rounded-full border border-white/10 text-white">+</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="h-fit rounded-[30px] border border-white/10 bg-black/25 p-8">
          <h2 className="font-serif text-3xl text-white">Order Summary</h2>
          <div className="mt-8 space-y-4 text-white/70">
            <div className="flex justify-between"><span>Subtotal</span><span>{currency(subtotal)}</span></div>
            <div className="flex justify-between"><span>Insured Shipping</span><span>{currency(shipping)}</span></div>
            <div className="flex justify-between border-t border-white/10 pt-4 font-serif text-2xl text-white"><span>Total</span><span>{currency(total)}</span></div>
          </div>
          <div className="mt-8 space-y-4">
            <input className="h-14 w-full rounded-full border border-white/10 bg-black/40 px-5 text-white outline-none" placeholder="Cardholder name" />
            <input className="h-14 w-full rounded-full border border-white/10 bg-black/40 px-5 text-white outline-none" placeholder="Card number" />
            <div className="grid grid-cols-2 gap-4">
              <input className="h-14 rounded-full border border-white/10 bg-black/40 px-5 text-white outline-none" placeholder="MM/YY" />
              <input className="h-14 rounded-full border border-white/10 bg-black/40 px-5 text-white outline-none" placeholder="CVC" />
            </div>
            <button className="w-full rounded-full bg-[#d4af37] px-8 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-black transition hover:bg-[#f1d47a]">
              Complete Secure Checkout
            </button>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 text-center text-xs uppercase tracking-[0.25em] text-white/55">
            <div className="rounded-[18px] border border-white/10 p-4">Visa</div>
            <div className="rounded-[18px] border border-white/10 p-4">Mastercard</div>
            <div className="rounded-[18px] border border-white/10 p-4">Amex</div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <div className="border-b border-[#d4af37]/20 bg-[#111111] px-6 py-3 text-center text-xs uppercase tracking-[0.35em] text-[#f3d27a]">
        Complimentary luxury gift wrapping on all orders this month
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <button onClick={() => goToPage('home')} className="text-left">
            <p className="font-serif text-3xl text-white">Maison Aurum</p>
            <p className="text-[10px] uppercase tracking-[0.45em] text-[#cba74d]">Luxury Jewellery</p>
          </button>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => goToPage(item.id)}
                className={`text-sm uppercase tracking-[0.25em] transition ${currentPage === item.id ? 'text-[#f3d27a]' : 'text-white/70 hover:text-white'}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button className="rounded-full border border-white/10 p-3 text-white/70 transition hover:border-[#d4af37] hover:text-[#f3d27a]">
              <Search className="h-4 w-4" />
            </button>
            <button onClick={() => goToPage('cart')} className="relative rounded-full border border-white/10 p-3 text-white/70 transition hover:border-[#d4af37] hover:text-[#f3d27a]">
              <ShoppingBag className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#d4af37] text-[10px] font-bold text-black">{cartCount}</span>
            </button>
          </div>

          <button onClick={() => setMobileMenuOpen((value) => !value)} className="rounded-full border border-white/10 p-3 lg:hidden">
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-white/10 bg-black/95 lg:hidden"
            >
              <div className="space-y-3 px-6 py-5">
                {navItems.map((item) => (
                  <button key={item.id} onClick={() => goToPage(item.id)} className="block w-full text-left text-sm uppercase tracking-[0.25em] text-white/75">
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {currentPage === 'home' && renderHome()}
        {currentPage === 'shop' && renderShop()}
        {currentPage === 'product' && renderProduct()}
        {currentPage === 'about' && renderAbout()}
        {currentPage === 'collections' && renderCollections()}
        {currentPage === 'blog' && renderBlog()}
        {currentPage === 'contact' && renderContact()}
        {currentPage === 'cart' && renderCart()}
      </main>

      <footer className="border-t border-white/10 bg-[#080808]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-4 lg:px-8">
          <div>
            <p className="font-serif text-3xl text-white">Maison Aurum</p>
            <p className="mt-4 text-white/60">A premium online jewellery destination blending timeless design and modern luxury commerce.</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#cba74d]">Contact Info</p>
            <div className="mt-5 space-y-3 text-white/65">
              <p>concierge@maisonaurum.com</p>
              <p>+1 (800) 555-0118</p>
              <p>Fifth Avenue, New York</p>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#cba74d]">Customer Care</p>
            <div className="mt-5 space-y-3 text-white/65">
              <button onClick={() => goToPage('contact')} className="block">Shipping & Returns</button>
              <button onClick={() => goToPage('cart')} className="block">Secure Checkout</button>
              <button onClick={() => goToPage('about')} className="block">Our Story</button>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#cba74d]">Social</p>
            <div className="mt-5 flex gap-3">
              {[Instagram, Facebook, Sparkles].map((Icon, index) => (
                <button key={index} className="rounded-full border border-white/10 p-3 text-white/70 transition hover:border-[#d4af37] hover:text-[#f3d27a]">
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
