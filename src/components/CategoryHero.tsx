import React from 'react'

export function CategoryHero({ src }: { src: string }) {
  return (
    <div
      className="w-full overflow-hidden rounded-2xl mb-6"
      style={{ height: '52.8vh' }}
    >
      <img
        src={src}
        alt=""
        className="w-full h-full object-cover object-center"
      />
    </div>
  )
}

export default CategoryHero
