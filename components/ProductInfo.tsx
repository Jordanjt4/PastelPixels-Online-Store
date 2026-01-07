"use client";

import { Heart, MinusCircle, PlusCircle } from 'lucide-react'
import { useState } from 'react'
import Favorite from './Favorite';
import { DynaPuff, Playpen_Sans } from 'next/font/google'
import useCart from '@/lib/hooks/useCart';

const dynapuff = DynaPuff({
    weight: "500",
    subsets: ['latin'],
})

const playpensans = Playpen_Sans({
    weight: "500",
    subsets: ['latin'],
})

const playpensans_description = Playpen_Sans({
    weight: "300",
    subsets: ['latin'],
})

const ProductInfo = ({ productInfo }: { productInfo: ProductType }) => {
    const [selectedOption, setSelectedOption] = useState<string>(productInfo.options[0]);
    const [quantity, setQuantity] = useState<number>(1);
    const cart = useCart();
    return (
        <div className="max-w-[400px] flex flex-col gap-4">
            <div className="flex justify-between items-center">
                <p className={`text-lg text-brown-1 ${dynapuff.className}`}>{productInfo.title}</p>
                <Favorite product={productInfo} />
            </div>

            <div className="flex gap-2">
                <p className={`text-brown-1 ${playpensans.className}`}>Category:</p>
                <p className={`text-brown-4 ${playpensans.className}`}>{productInfo.category}</p>
            </div>

            <p className={`text-2xl text-red-3 ${dynapuff.className}`}>$ {productInfo.price}</p>

            <div className="flex flex-col gap-2">
                <p className={`text-brown-1 text-lg ${playpensans.className}`}>Description:</p>
                <p className={`text-brown-3 ${playpensans_description.className}`}>{productInfo.description}</p>
            </div>

            {productInfo.options.length > 0 && (
                <div className="flex flex-col gap-2">
                    <p className={`text-brown-1 text-lg ${playpensans.className}`}>Options:</p>
                    <div className="flex gap-2">
                        {productInfo.options.map((option, index) => (
                            <p key={index}
                                className={`bg-box-1 text-brown-1 border-3 border-brown-3 px-2 py-1 rounded-lg cursor-pointer 
                                    ${playpensans.className} ${selectedOption === option && "bg-brown-2 text-brown-1"}`}
                                onClick={() => setSelectedOption(option)}
                            >
                                {option}
                            </p>
                        ))}
                    </div>
                </div>
            )}

            <div className="flex flex-col gap-2">
                <p className={`text-brown-1 text-lg ${playpensans.className}`}>Quantity:</p>
                <div className="flex gap-4 items-center">
                    <MinusCircle className={`text-brown-1 hover:text-red-3 cursor-pointer ${playpensans.className}`} onClick={() => (quantity > 1) && setQuantity(quantity - 1)} />
                    <p className={`text-brown-1 ${playpensans.className}`}>{quantity}</p>
                    <PlusCircle className={` text-brown-1 hover:text-red-3 cursor-pointer ${playpensans.className}`} onClick={() => setQuantity(quantity + 1)} />
                </div>
            </div>

            <button className={`border-3 bg-brown-2 py-3 rounded-lg hover:bg-brown-2 hover:text-box-1 text-brown-1 ${dynapuff.className}`}
                onClick={() => { cart.addItems({ item: productInfo, quantity, option: selectedOption }) }}
            >Add to Cart
            </button>
        </div>
    )
}

export default ProductInfo