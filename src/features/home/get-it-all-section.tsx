import Link from 'next/link'

const CATEGORIES = [
  { label: 'Furniture', image: '/images/4.png' },
  { label: 'Outdoor', image: '/images/8.png' },
  { label: 'Plants', image: '/images/10.avif' },
  { label: 'Lighting', image: '/images/lightning.png' },
  { label: 'Decor', image: '/images/decor.png' },
  { label: 'Textiles Bedding', image: '/images/6.png' },
  { label: 'Rugs', image: '/images/10.png' },
  { label: 'Kitchen', image: '/images/12.png' },
]

export function GetItAllSection() {
  return (
    <section className="py-20 bg-white mb-12">
      <div className="text-center mb-8 md:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-light text-black tracking-tight mb-6">
          Smarter Way to Style Your Home
        </h2>
        <div className="text-base text-black/70 mx-auto">
          <span className="block mx-auto max-w-2xl text-center">
            Discover furniture and décor tailored to your taste and budget,
          </span>
          <span className="block mx-auto w-3/4 text-center mt-1">
            sourced from trusted brands and emerging designers.
          </span>
          <span className="block mx-auto w-1/2 text-center mt-2">
            Our intelligent system lets you add, replace, or remove products
            effortlessly—giving you full control to shape your space in real
            time.
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4 sm:gap-8 sm:px-8 md:gap-12 md:px-12 max-w-7xl mx-auto">
        {CATEGORIES.map((category) => {
          const slug = category.label
            .toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^a-z0-9-]/g, '')
          return (
            <Link
              key={category.label}
              href={`/${slug}`}
              className="flex flex-col items-center"
            >
              <h3 className="text-xl font-light text-black mb-8">
                {category.label}
              </h3>
              <div className="w-full aspect-square bg-white/50 rounded-lg overflow-hidden">
                <img
                  src={category.image}
                  alt={category.label}
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
