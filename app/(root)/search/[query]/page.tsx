import ProductCard from '@/components/ProductCard';
import { getSearchedProducts } from '@/lib/actions/actions';
import React from 'react'

const SearchPage = async ({params}: {params: Promise<{query: string}>}) => {
    const {query} = await params;
    const searchedProducts = await getSearchedProducts(query);

    const decodedQuery = decodeURIComponent(query)
    
    return (
        <div className="px-10 py-5">
            <p className="my-10">Search results for {query}</p> 
            {!searchedProducts || searchedProducts.length === 0 && (
                <p className="my-5">No results found.</p>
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