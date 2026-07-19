import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import { categories } from "../data/categories";
import { sidebarCategories } from "../data/sidebarCategories";
import ProductCard from "../components/ProductCard";
import CategoryIcon from "../components/CategoryIcon";
import CountdownTimer from "../components/CountdownTimer";
import hero from "../assets/images/hero.png";
import havit from "../assets/images/havit.png";
import laptop from "../assets/images/laptop.png";
import playStation from "../assets/images/playStation.png";
import womenCloth from "../assets/images/womenCloth.png";
import blackSpeakers from "../assets/images/blackSpeakers.png";
import perfume from "../assets/images/perfume.png";
import boombox from "../assets/images/boombox.png";

const flashSaleProducts = products.filter((p) => p.flashSale);
const bestSellingProducts = products.filter((p) => p.bestSeller);
const exploreProducts = products.filter((p) => p.explore);
const speakerProduct = products.find((p) => p.id === "p13");

const heroSlides = [
  {
    title: "iPhone 14 Series",
    heading: "Up to 10% off Voucher",
    linkTo: "/product/p7",
    image: hero,
  },
  {
    title: "EOS Cameras",
    heading: "Capture more for less",
    linkTo: "/product/p6",
    image: havit,
  },
  {
    title: "Gaming Laptops",
    heading: "Up to 15% off this week",
    linkTo: "/product/p7",
    image: laptop,
  },
];

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-4 mb-4">
      <span className="w-5 h-10 bg-brand rounded-sm" />
      <span className="text-brand text-sm font-semibold">{children}</span>
    </div>
  );
}

function NavArrows() {
  return (
    <div className="flex gap-2">
      <button aria-label="Previous" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
        &larr;
      </button>
      <button aria-label="Next" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
        &rarr;
      </button>
    </div>
  );
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setActiveSlide((i) => (i + 1) % heroSlides.length), 5000);
    return () => clearInterval(interval);
  }, []);

  const slide = heroSlides[activeSlide];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <section className="grid md:grid-cols-[220px_1fr] gap-8 my-8">
        <ul className="hidden md:block border-r border-black/10 pr-6 py-2 space-y-4">
          {sidebarCategories.map((c) => (
            <li key={c.name} className="flex items-center justify-between text-sm text-ink/80 hover:text-brand cursor-pointer">
              {c.name}
              {c.hasSubmenu && <span className="text-black/40">&rsaquo;</span>}
            </li>
          ))}
        </ul>

        {/* Hero banner — inline here rather than its own component since
            it's only ever used on this one page. */}
        <div className="relative bg-ink text-white rounded-md overflow-hidden flex items-center justify-between px-8 sm:px-14 py-10 min-h-[340px]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl leading-none">&#63743;</span>
              <span className="text-sm text-white/80">{slide.title}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold max-w-xs leading-tight">{slide.heading}</h1>
            <Link
              to={slide.linkTo}
              className="inline-flex items-center gap-2 mt-6 border-b border-white text-sm pb-0.5"
            >
              Shop Now <span>&rarr;</span>
            </Link>
          </div>

          <img src={slide.image} alt={slide.title} className="hidden sm:block max-h-64 object-contain" />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                aria-label={`Show slide ${i + 1}`}
                className={`w-2 h-2 rounded-full ${i === activeSlide ? "bg-white" : "bg-white/30"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sales */}
      <section className="py-10 border-b border-black/10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-8">
          <div>
            <SectionLabel>Today's</SectionLabel>
            <div className="flex items-end gap-10">
              <h2 className="text-2xl sm:text-3xl font-semibold">Flash Sales</h2>
              <CountdownTimer />
            </div>
          </div>
          <NavArrows />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {flashSaleProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            to="/search?q=gaming"
            className="bg-brand text-white px-10 py-3 rounded text-sm font-medium"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="py-10 border-b border-black/10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-8">
          <div>
            <SectionLabel>Categories</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-semibold">Browse By Category</h2>
          </div>
          <NavArrows />
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {categories.map((c) => (
            <Link
              key={c.name}
              to={`/search?q=${encodeURIComponent(c.name.toLowerCase())}`}
              className="border border-black/15 rounded-md py-6 flex flex-col items-center gap-3 hover:bg-brand hover:text-white hover:border-brand transition-colors"
            >
              {c.name === "Audio" ? (
                <img src={boombox} alt="Audio" className="w-7 h-7 object-contain" />
              ) : (
                <CategoryIcon icon={c.icon} className="w-7 h-7" />
              )}
              <span className="text-xs">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Selling Products */}
      <section className="py-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-8">
          <div>
            <SectionLabel>This Month</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-semibold">Best Selling Products</h2>
          </div>
          <Link to="/search?q=a" className="bg-brand text-white px-6 py-2.5 rounded text-sm">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {bestSellingProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Music promo banner */}
      <section className="py-10">
        <div className="bg-ink text-white rounded-md flex items-center justify-between px-8 sm:px-14 py-10">
          <div>
            <p className="text-green-600 text-sm font-semibold mb-3">Categories</p>
            <h2 className="text-2xl sm:text-3xl font-semibold max-w-xs leading-tight">
              Enhance Your Music Experience
            </h2>
            <div className="mt-6">
              <CountdownTimer variant="circles" />
            </div>
            <Link
              to={`/product/${speakerProduct.id}`}
              className="inline-block mt-6 bg-green-600 text-white px-6 py-2.5 rounded text-sm"
            >
              Buy Now
            </Link>
          </div>
          <img
            src={speakerProduct.image}
            alt={speakerProduct.name}
            className="hidden sm:block max-h-56 object-contain"
          />
        </div>
      </section>

      {/* Explore Our Products */}
      <section className="py-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-8">
          <div>
            <SectionLabel>Our Products</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-semibold">Explore Our Products</h2>
          </div>
          <NavArrows />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {exploreProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link to="/search?q=a" className="bg-brand text-white px-10 py-3 rounded text-sm font-medium">
            View All Products
          </Link>
        </div>
      </section>

      {/* New Arrival */}
      <section className="py-10">
        <SectionLabel>Featured</SectionLabel>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-8">New Arrival</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <ArrivalTile
            image={playStation}
            title="PlayStation 5"
            subtitle="Black and White version of the PS5 coming out on sale."
            linkTo={`/product/${speakerProduct.id}`}
            className="min-h-[280px] md:min-h-[420px]"
          />

          <div className="grid grid-rows-[1fr_1fr] gap-6">
            <ArrivalTile
              image={womenCloth}
              title="Women's Collections"
              subtitle="Featured woman collections that give you another vibe."
              linkTo="/search?q=fashion"
              className="min-h-[190px]"
            />
            <div className="grid grid-cols-2 gap-6">
              <ArrivalTile
                image={blackSpeakers}
                title="Speakers"
                subtitle="Amazon wireless speakers"
                linkTo={`/product/${speakerProduct.id}`}
                className="min-h-[190px]"
              />
              <ArrivalTile
                image={perfume}
                title="Perfume"
                subtitle="GUCCI INTENSE OUD EDP"
                linkTo="/search?q=beauty"
                className="min-h-[190px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <section className="py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        <Feature
          icon={<TruckIcon className="w-7 h-7" />}
          title="FREE AND FAST DELIVERY"
          subtitle="Free delivery for all orders over $140"
        />
        <Feature
          icon={<HeadsetIcon className="w-7 h-7" />}
          title="24/7 CUSTOMER SERVICE"
          subtitle="Friendly 24/7 customer support"
        />
        <Feature
          icon={<ShieldIcon className="w-7 h-7" />}
          title="MONEY BACK GUARANTEE"
          subtitle="We return money within 30 days"
        />
      </section>
    </div>
  );
}

function ArrivalTile({ image, title, subtitle, linkTo, className = "" }) {
  return (
    <Link
      to={linkTo}
      className={`relative rounded-md overflow-hidden bg-ink text-white block group ${className}`}
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-80 transition-opacity"
      />
      <div className="relative z-10 h-full flex flex-col justify-end p-5">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-xs text-white/80 max-w-[220px] mt-1">{subtitle}</p>
        <span className="text-xs underline mt-2 inline-block w-fit">Shop Now</span>
      </div>
    </Link>
  );
}

function Feature({ icon, title, subtitle }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-16 h-16 rounded-full bg-ink text-white flex items-center justify-center ring-8 ring-black/5">
        {icon}
      </div>
      <p className="font-semibold text-sm">{title}</p>
      <p className="text-xs text-muted">{subtitle}</p>
    </div>
  );
}

function TruckIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M3 6h11v9H3z" />
      <path d="M14 10h4l3 3v2h-7z" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17.5" cy="18" r="1.6" />
    </svg>
  );
}

function HeadsetIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="4" height="6" rx="1.5" />
      <rect x="17" y="14" width="4" height="6" rx="1.5" />
      <path d="M19 20a4 4 0 0 1-4 2h-2" />
    </svg>
  );
}

function ShieldIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}
