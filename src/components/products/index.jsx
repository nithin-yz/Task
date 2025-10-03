import React, { useMemo } from 'react'
import { Product1, Product2, Product3 } from '../../assets'

const Index = () => {
  const products = useMemo(() => [
    {
      id: 1,
      title: 'THE FULL WORKS',
      subtitle: 'Buff, prep & plump kit',
      price: '£42.00',
      compareAt: '£54.00',
      discount: '22% OFF',
      img: Product1,
      colors: ['bg-gray-200', 'bg-pink-300', 'bg-red-500']
    },
    {
      id: 2,
      title: 'FILTER FREE',
      subtitle: 'Smooth, plump & prep kit',
      price: '£35.00',
      compareAt: '£40.00',
      discount: '10% OFF',
      img: Product2,
      colors: ['bg-gray-200', 'bg-pink-300']
    },
    {
      id: 3,
      title: 'PLUMP & FILL LINER BUNDLES',
      subtitle: 'Plumping lip liner kit',
      price: '£35.00',
      compareAt: '£48.00',
      discount: '27% OFF',
      img: Product3,
      colors: ['bg-gray-200', 'bg-pink-300', 'bg-red-500']
    },
    {
      id: 4,
      title: 'PREP & PLUMP',
      subtitle: 'Prime, hydrate & plump it',
      price: '£24.00',
      compareAt: '£30.00',
      discount: '20% OFF',
      img: Product1,
      colors: ['bg-gray-200', 'bg-pink-300']
    }
  ], [])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-orange-600 font-extrabold text-2xl sm:text-3xl md:text-4xl">PLUMPING KITS</h2>
        <button className="px-4 py-1 border border-orange-500 text-orange-600 rounded-full text-sm font-semibold">SHOP ALL KITS</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <div key={p.id} className="relative p-4 flex flex-col items-center">
            {p.discount && (
              <span className="absolute left-5 top-7 text-[10px] font-bold bg-orange-500 text-white rounded-full px-2 py-[2px] border border-orange-300">{p.discount}</span>
            )}
            <div className="rounded-2xl border border-orange-300 w-full grid place-items-center">
              <img src={p.img} alt={p.title} className="object-fit" />
            </div>
            <div className="w-full mt-3">
              <h3 className="font-bold text-sm md:text-base">{p.title}</h3>
              <p className="text-sm text-gray-600">{p.subtitle}</p>
              <p className="text-sm mt-1 flex items-center gap-2">
                <span className="text-orange-600 font-semibold">{p.price}</span>
                {p.compareAt && <span className="line-through text-gray-400">{p.compareAt}</span>}
              </p>
              <div className="flex items-center gap-2 mt-2">
                {(p.colors ?? ['bg-gray-200', 'bg-pink-300', 'bg-red-500']).map((color, idx) => (
                  <span key={idx} className={`inline-block h-3 w-3 rounded-full ${color}`}></span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Index
