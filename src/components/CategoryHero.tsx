import React from 'react'

export function CategoryHero({ src }: { src: string }) {
  return (
    <div
      className="w-full overflow-hidden rounded-2xl mb-6 bg-[#f0eeeb] flex items-center justify-center"
      style={{ height: '52.8vh' }}
    >
      <img
        src={src}
        alt=""
        className="max-w-full max-h-full object-contain object-center"
      />
    </div>
  )
}

export default CategoryHero
