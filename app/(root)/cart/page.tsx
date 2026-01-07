"use client";

import useCart from '@/lib/hooks/useCart'
import { MinusCircle, PlusCircle, Trash } from 'lucide-react';
import Image from 'next/image';
import { DynaPuff, Playpen_Sans } from 'next/font/google'
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

const dynapuff = DynaPuff({
    weight: "500",
    subsets: ['latin'],
})

const playpensans = Playpen_Sans({
    weight: "500",
    subsets: ['latin'],
})

const Cart = () => {
    const { user } = useUser();
    const cart = useCart();
    const router = useRouter();

    // loops through and builds a final value
    // left is how to calculate the new value, the right is what value it starts
    const subtotal = cart.cartItems.reduce((acc, cartItem) => acc + cartItem.item.price * cartItem.quantity, 0)
    const subtotalRounded = parseFloat(subtotal.toFixed(2)) // toFixed returns a string

    const customer = {
      clerkId: user?.id,
      email: user?.emailAddresses[0].emailAddress,
      name: user?.fullName,
    }

    const handleCheckout = async () => {
      try {
        if (!user) {
          router.push("/sign-in")
        } else {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/checkout`, {
            method: "POST",
            body: JSON.stringify({cartItems: cart.cartItems, customer})
          });
          const data = await res.json();
          window.location.href = data.url;
        }
      } catch (err) {
        console.log("[checkout_POST]", err)
      }
    }

    return (
      <div className="flex gap-20 py-16 px-10 max-lg:flex-col">
        <div className="w-2/3 max-lg:w-full">
          <div className="flex justify-between">
            <p className={`text-brown-1 text-2xl ${dynapuff.className}`}>Shopping Cart</p>
            <Image src="/checkout_decor.png" width={100} height={100} alt="stamp decor" />
          </div>
          <hr className="my-6 text-brown-1" />

          {cart.cartItems.length === 0 ? (
            <p className={`${playpensans.className} text-brown-1 text-sm`}>No items in cart.</p>
          ) : (
            <div className="flex flex-col gap-6">
              {cart.cartItems.map((cartItem) => (
                <div key={cartItem.item._id} className="w-full max-sm:flex-col max-sm:gap-3 flex bg-blue-3 rounded-lg hover:bg-blue-1 px-6 py-5 
                  items-center max-sm:items-start justify-between">
                  <div className="flex items-center">
                    <Image src={cartItem.item.media[0]} width={100} height={100} className="rounded-lg w-32 h-32 object-cover" alt="product" />
                    <div className="flex flex-col gap-3 ml-4">
                      <p className={`${dynapuff.className} text-lg text-brown-1`}>{cartItem.item.title}</p>
                      {cartItem.option && (
                        <p className={`${playpensans.className} text-lg text-brown-3`}>{cartItem.option}</p>
                      )}
                      <p className={`${dynapuff.className} text-sm text-red-3`}>${cartItem.item.price}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center">
                    <MinusCircle className={`text-brown-1 hover:text-red-3 cursor-pointer ${playpensans.className}`} onClick={() => cart.decreaseQuantity(cartItem.item._id)} />
                    <p className={`text-brown-1 ${playpensans.className}`}>{cartItem.quantity}</p>
                    <PlusCircle className={` text-brown-1 hover:text-red-3 cursor-pointer ${playpensans.className}`} onClick={() => cart.increaseQuantity(cartItem.item._id)} />
                  </div>

                  <Trash className="text-brown-1 hover:text-red-3 cursor-pointer" onClick={() => cart.removeItems(cartItem.item._id)} />
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="w-1/3 max-lg:w-full flex flex-col gap-8 bg-box-1 border-3 border-brown-2 rounded-lg px-4 py-5">
          <p className={`${dynapuff.className} text-brown-1 text-2xl`}>Summary <span>{`(${cart.cartItems.length} ${cart.cartItems.length > 1 ? "items" : "item"})`}</span></p>
          <div className="flex justify-between">
            <span className={`${dynapuff.className} text-lg text-brown-1`}>Total Amount:</span>
            <span className={`${dynapuff.className} text-lg text-red-3`}>${subtotalRounded}</span>
          </div>
          <button className={`border-3 border-brown-2 ${dynapuff.className} rounded-lg bg-box-2 text-brown-1 py-3 w-full hover:bg-brown-2 hover:text-white`}
            onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    )
  }

export default Cart