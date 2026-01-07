import { getCollections } from '@/lib/actions/actions'
import Image from 'next/image';
import Link from 'next/link';
import { DynaPuff, Playpen_Sans } from 'next/font/google'
import homeDecor from "../public/home_decor_1.png"

const dynapuff = DynaPuff({
    weight: "500",
    subsets: ['latin'],
})

const playpensans = Playpen_Sans({
    weight: "500",
    subsets: ['latin'],
})

const Collections = async () => {
    const collections = await getCollections();
    return (
        <div className="flex flex-col items-center py-8 gap-4">
            <p className={`text-lg ${dynapuff.className} text-brown-1`}>Collections</p>
            <div className="relative w-full pb-12 pt-4">
                <div className="absolute top-0 left-0 w-full h-12 bg-repeat-x" style={{ backgroundImage: `url(/red_blue_stripe_border.png)` }}></div>
                <div className="flex items-center bg-blue-3 w-full justify-center gap-8">
                    {!collections || collections.length === 0 ? <p className={`text-sm ${playpensans.className}`}>No Collections Found</p> :
                        <div className="flex gap-8 mb-8">
                            {collections.map((collection: CollectionType) => (
                                <Link href={`/collections/${collection._id}`} key={collection._id}>
                                    <div className="flex flex-col items-center gap-2 cursor-pointer">
                                        <Image src={collection.image[0]} alt={collection.title} width={130} height={200} className="cursor-pointer mt-8"></Image>
                                        <p className={`text-sm ${playpensans.className} text-blue-2 text-center`}>{collection.title}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    }
                    <Image src={homeDecor} width={200} alt="home_decor_png" />
                </div>
                <div className="absolute bottom-0 right-0 w-full h-12 bg-repeat-x" style={{ backgroundImage: `url(/red_blue_stripe_border.png)` }}></div>
            </div>
        </div>
    )
}

export default Collections