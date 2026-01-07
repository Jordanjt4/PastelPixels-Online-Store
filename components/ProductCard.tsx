"use client";

import { Heart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { DynaPuff, Playpen_Sans } from 'next/font/google'
import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation';
import Favorite from './Favorite';

const dynapuff = DynaPuff({
    weight: "500",
    subsets: ['latin'],
})

const playpensans = Playpen_Sans({
    weight: "500",
    subsets: ['latin'],
})

const ProductCard = ({product} :  {product: ProductType}) => {
  return (
    <div className="relative group">
        <Image src="/flag.png" alt="flag" width={30} height={30} className="absolute
            -top-10 -right-3 z-0 opacity-0 translate-y-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0
            pointer-events-none" />
        <div className="relative bg-box-1 rounded-2xl p-4 border-3 border-brown-2 z-10"
            style={{
                boxShadow: "-15px 15px 0px #B29696",
            }}>
            <Link href={`/products/${product._id}`} className="w-[220px] flex flex-col gap-3">
                <div className="relative h-[250px] w-full overflow-hidden rounded-lg">
                    <Image src={product.media[0]} alt='product' fill className="object-cover" />
                </div>
                <div className="bg-box-2 p-2 rounded-2xl">
                    <p className={`${dynapuff.className} text-brown-3`}>{product.title}</p>
                    <p className={`text-sm ${playpensans.className} text-brown-2`}>{product.category}</p>
                </div>
                <div className="flex justify-between items-center">
                    <p className={`text-lg ${dynapuff.className} text-brown-1`}>${product.price}</p>
                    <Favorite product={product} />
                </div>
                
            </Link>
        </div>
    </div>
    
    
  )
}

export default ProductCard