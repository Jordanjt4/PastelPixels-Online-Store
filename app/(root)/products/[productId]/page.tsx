import Gallery from '@/components/Gallery'
import ProductInfo from '@/components/ProductInfo'
import { getProductDetails } from '@/lib/actions/actions'
import { parseAppSegmentConfig } from 'next/dist/build/segment-config/app/app-segment-config'
import Image from 'next/image'
import React from 'react'

// get product details with productId and display when the card is clicked
const ProductDetails = async ({ params }: { params: Promise<{ productId: string }> }) => {
    const { productId } = await params
    const productDetails = await getProductDetails(productId)
    return (
        <div className="flex items-center justify-center">
            <div className="w-[80%] bg-brown-5 flex flex-col items-center justify-center bg-repeat-y"
                style={{
                    backgroundImage: "url(/red_blue_stripe_border_2.png), url(/red_blue_stripe_border_2.png)",
                    backgroundPosition: "left top, right top",
                    backgroundRepeat: "repeat-y, repeat-y",
                    backgroundSize: "auto, auto",
                }}>
                <div className=" mx-auto flex justify-center items-start gap-16 py-10 px-5 
                                max-md:flex max-md:items-center">

                    <Gallery productMedia={productDetails.media} />
                    <ProductInfo productInfo={productDetails} />
                </div>
                <Image src="/stamp.png" alt="stamp decor" width={150} height={150} className="py-20" />
            </div>
        </div>
        

    )
}

export default ProductDetails