import ProductCard from '@/components/ProductCard'
import { getCollectionDetails } from '@/lib/actions/actions'
import Image from 'next/image'
import React from 'react'

const CollectionDetails = async ({params} : {params: Promise<{collectionId: string}>}) => {
    const {collectionId} = await params
    const collectionDetails = await getCollectionDetails(collectionId)
    
    return (
        <div className="px-10 py-5 flex flex-col items-center gap-8">
            <p>{collectionDetails.title}</p>
            <p className="max-w-[900px]">{collectionDetails.description}</p>
            <div className="flex flex-wrap gap-16 mx-auto">
                {collectionDetails.products.map((product: ProductType) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    )
}

export default CollectionDetails

export const dynamic = "force-dynamic";