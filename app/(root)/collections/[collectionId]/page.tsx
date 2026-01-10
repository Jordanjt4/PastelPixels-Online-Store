import ProductCard from '@/components/ProductCard'
import { getCollectionDetails } from '@/lib/actions/actions'
import { DynaPuff, Playpen_Sans } from 'next/font/google'


const dynapuff = DynaPuff({
    weight: "500",
    subsets: ['latin'],
})

const playpensans = Playpen_Sans({
    weight: "500",
    subsets: ['latin'],
})
const CollectionDetails = async ({params} : {params: Promise<{collectionId: string}>}) => {
    const {collectionId} = await params
    const collectionDetails = await getCollectionDetails(collectionId)
    
    return (
        <div className="px-10 py-5 flex flex-col items-center gap-8">
            <p className={`${dynapuff.className} text-brown-1`}>{collectionDetails.title}</p>
            <p className={`${playpensans.className} text-brown-2 max-w-[900px]`}>{collectionDetails.description}</p>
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