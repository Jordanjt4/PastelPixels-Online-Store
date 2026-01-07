import { getProducts } from '@/lib/actions/actions'
import React from 'react'
import ProductCard from './ProductCard';
import Image from 'next/image';
import { DynaPuff } from 'next/font/google'

const dynapuff = DynaPuff({
    weight: "500",
    subsets: ['latin'],
})


const ProductsList = async () => {
    const products = await getProducts();
    return (
        <div className="w-full">
            <div className="flex flex-wrap justify-center items-center gap-6 px-6 lg:justify-between lg:px-40">
                <Image src="/wing.png" alt="home_decor" width={80} height={100} className="scale-x-[-1]" />
                <Image src="/home_decor_2.png" alt="home_decor" width={300} height={150} />
                <Image src="/wing.png" alt="home_decor" width={80} height={100} />
            </div>
            <div className="flex flex-col items-center gap-10 py-4">
                <p className={`${dynapuff.className} text-lg text-brown-1`}>New Release</p>
                {!products ||  products.length === 0 ? (<p>No products found</p>) : (
                    <div className="w-full py-2 border-y-2 border-dashed border-brown-1">
                        <div className="border-y-2 border-brown-1 w-full">
                            <div className="bg-blue-1 flex flex-wrap justify-center w-[90%] mx-auto gap-16 py-14 overflow-visible">
                                {products.slice(0,4).map((product: ProductType) => (
                                    <ProductCard key={product._id} product={product} />
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ProductsList