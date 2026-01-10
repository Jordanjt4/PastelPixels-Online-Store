import ProductCard from '@/components/ProductCard';
import { getSearchedProducts } from '@/lib/actions/actions';
import { DynaPuff, Playpen_Sans } from 'next/font/google'


const dynapuff = DynaPuff({
    weight: "500",
    subsets: ['latin'],
})

const playpensans = Playpen_Sans({
    weight: "500",
    subsets: ['latin'],
})

const SearchPage = async ({params}: {params: Promise<{query: string}>}) => {
    const {query} = await params;
    const searchedProducts = await getSearchedProducts(query);

    const decodedQuery = decodeURIComponent(query)
    
    return (
        <div className="px-10 py-5">
            <p className={`${dynapuff.className} text-brown-1 my-10`}>Search results for {query}</p>
            {!searchedProducts || searchedProducts.length === 0 && (
                <p className={`${playpensans.className} text-brown-2 my-5`}>No results found.</p>
            )}
            <div className="flex flex-wrap gap-16">
                {searchedProducts?.map((product: any) => {
                    return <ProductCard key={product._id} product={product} />
                })}
            </div>
        </div>
    )
}

export default SearchPage