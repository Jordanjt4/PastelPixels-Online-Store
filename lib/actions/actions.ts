export const getCollections = async () => {
    const collections = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/collections`);
    const data = await collections.json();
    console.log("data", data);
    return data;
}

export const getCollectionDetails = async (collectionId: string) => {
    const collection = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/collections/${collectionId}`);
    return await collection.json();
}
 
export const getProducts = async () => {
    const products = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`);
    const data = await products.json();
    console.log("products data", data)
    return data;
}

export const getProductDetails = async (productId: string) => {
    const product = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}`);
    return await product.json()
}

export const getSearchedProducts = async (query: string) => {
    const searchedProducts = await fetch (`${process.env.NEXT_PUBLIC_API_URL}/api/search/${query}`);
    return await searchedProducts.json();
}