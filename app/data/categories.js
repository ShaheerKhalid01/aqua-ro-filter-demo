/*'use client'
import Image from 'next/image'

const Categories = () => {
  return (
    <div className="w-full py-8 overflow-x-auto">
      <div className="container mx-auto px-4">
        <div className="flex justify-center space-x-6 min-w-max">
          {[1, 2, 3, 4, 5].map((item) => (
            <div 
              key={item} 
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex-shrink-0"
            >
              <Image 
                src={`/category${item}.png`} 
                width={180} 
                height={180} 
                alt={`Category ${item}`}
                className="object-cover w-40 h-40 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white font-semibold text-sm px-2 text-center">Category {item}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// export default Categories*/