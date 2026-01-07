"use client";

import { UserButton, useUser } from '@clerk/nextjs';
import { CircleUserRound, Menu, Search, ShoppingCart } from 'lucide-react';
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { Input } from './ui/input';
import { DynaPuff, Playpen_Sans } from 'next/font/google'
import useCart from '@/lib/hooks/useCart';
import { useRouter } from 'next/navigation';

const dynapuff = DynaPuff({
    weight: "500",
    subsets: ['latin'],
})

const playpensans = Playpen_Sans({
    weight: "500",
    subsets: ['latin'],
})

const Navbar = () => {
    const router = useRouter();
    const { user } = useUser();
    const cart = useCart();

    const [dropdownMenu, setDropdownMenu] = useState(false);
    const [query, setQuery] = useState("");

    return (
        <div className={dynapuff.className}>
            <div className={`bg-brown-2 sticky gap-2 top-0 z-10 py-1 px-10 flex mb-3 text-white justify-center max-sm:px-2 ${playpensans.className}`}>
                <p>annoucement space</p>
            </div>
            <div className="bg-blue-1 sticky top-0 z-10 py-2 px-10 flex justify-between items-center">
                <div  className="flex items-center">
                    <Link href="/" className="mr-3">
                        <Image src="/logo.png" alt="logo" width={60} height={60} />
                    </Link>
                    <Link href="/" className="text-2xl text-blue-2 [text-shadow:-1px_-1px_0_#FFFFFF,1px_-1px_0_#FFFFFF,-1px_1px_0_#FFFFFF,1px_1px_0_#FFFFFF]"
                    >PastelPixels</Link>
                </div>
                
                <div className="flex gap-4 max-lg:hidden">
                    <Link href="/" className="text-lg text-brown-1 hover:text-blue-2">Home</Link>
                    <Link href={user ? "/wishlist" : "/sign-in"} className="text-lg text-brown-1 hover:text-blue-2">Wishlist</Link>
                    <Link href={user ? "/orders" : "/sign-in"} className="text-lg text-brown-1 hover:text-blue-2">Orders</Link>
                </div>

                <div className="flex gap-3 max-w-[350px] max-sm:max-w-[120px]">
                    <input className={`${playpensans.className} w-64 bg-white border border-brown-2 rounded-lg placeholder:text-grey-1 placeholder:${playpensans.className}`}
                        placeholder="search..." value={query} onChange={(e) => setQuery(e.target.value)} />
                    <button disabled={query === ""} onClick={() => router.push(`/search/${query}`)}>
                        <Search className="text-blue-2 cursor-pointer hover:text-brown-1 h-4 w-4" />
                    </button>
                </div>

                <div className="relative flex gap-3 items-center">
                    <Link href="/cart" className="flex items-center gap-3 border rounded-lg px-2 py-1 text-blue-2 max-md:hidden">
                        <ShoppingCart />
                        <p className="text-base-bold text-blue-2">Cart ({cart.cartItems.length})</p>
                    </Link>

                    <Menu className="cursor-pointer text-blue-2 lg:hidden" onClick={() => setDropdownMenu(!dropdownMenu)} />

                    {dropdownMenu && (
                        <div className="absolute top-12 right-5 flex flex-col gap-4 p-3 rounded-lg border bg-white text-base-bold lg:hidden">
                            <Link href="/wishlist" className="hover:text-brown-1">Wishlist</Link>
                            <Link href="/orders" className="hover:text-brown-1">Orders</Link>
                            <Link href="/cart" className="flex items-center gap-3 border rounded-lg px-2 py-1 text-blue-2">
                                <ShoppingCart />
                                <p className="text-base-bold text-blue-2">Cart ({cart.cartItems.length})</p>
                            </Link>
                        </div>
                    )}

                    {user ? (
                        <UserButton />
                    ) : (
                        <Link href="/sign-in"><CircleUserRound /></Link>
                    )}
                </div>
            </div>
            <div className="mt-1 border-b-2 border-dashed border-brown-3" />
        </div>
    );
}

export default Navbar