"use client";

import useCart from '@/lib/hooks/useCart';
import Link from 'next/link';
import React, { useEffect } from 'react';
import { DynaPuff, Playpen_Sans } from 'next/font/google';

const dynapuff = DynaPuff({
    weight: "500",
    subsets: ['latin'],
})

const playpensans = Playpen_Sans({
    weight: "500",
    subsets: ['latin'],
})

const Success = () => {
    const cart = useCart();
    useEffect(() => {
        cart.clearCart();
    }, [])

    return (
        <div className="h-screen flex flex-col justify-center items-center gap-5">
            <p className={`${dynapuff.className} text-blue-2 text-2xl`}>Successful Payment</p>
            <p className={`${playpensans.className} text-brown-1 text-lg`}>Thank you for your purchase!</p>
            <Link href="/" className={`${playpensans.className} rounded-lg bg-box-1 text-brown-3 p-4 border-3 border-brown-3 hover:bg-brown-3 hover:text-white`}>Continue Shopping</Link>
        </div>
    )
}

export default Success