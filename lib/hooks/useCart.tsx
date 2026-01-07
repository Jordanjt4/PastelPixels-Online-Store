import {create} from "zustand"
import {toast} from "react-hot-toast"
import {persist, createJSONStorage} from "zustand/middleware"

interface CartItem{
    item: ProductType;
    quantity: number;
    option: string;
}

interface CartStore {
    cartItems: CartItem[];
    addItems: (item: CartItem) => void;
    removeItems: (_id: string) => void;
    increaseQuantity: (_id: string) => void;
    decreaseQuantity: (_id: string) => void;
    clearCart: () => void;
}

// custom store to hold cart state and update it anywhere

const useCart = create(persist<CartStore>(
    (set, get) => ({
        cartItems: [],
        addItems: (data: CartItem) => {
            const {item, quantity, option} = data
            const currentItems = get().cartItems // reads current what is in store
            // sees if hte product you're trying to add already exists in the cart
            const isExisting = currentItems.find((cartItem) => cartItem.item._id === item._id) 

            if (isExisting) {
                return toast("Item already in cart", {icon: "🛒"})
            }

            set({cartItems: [...currentItems, {item, quantity, option}]})
            toast.success("Item added to cart", {icon: "🛒"})
        },
        removeItems: (_id: String) => {
            const newCartItems = get().cartItems.filter((cartItem) => cartItem.item._id !== _id)
            set({cartItems: newCartItems})
            toast.success("Item removed from cart")
        },
        increaseQuantity: (_id: String) => {
            const newCartItems = get().cartItems.map((cartItem) =>
                cartItem.item._id === _id
                    ? {...cartItem, quantity: cartItem.quantity + 1}
                    : cartItem
            );
            set({cartItems: newCartItems})
            toast.success("Quantity increased")
        },
        decreaseQuantity: (_id: String) => {
            const cartItems = get().cartItems
            const targetItem = cartItems.find((cartItem) => cartItem.item._id === _id)
            if (!targetItem || targetItem.quantity === 0) {
                return;
            }
            const newCartItems = get().cartItems.map((cartItem) =>
                cartItem.item._id === _id
                    ? {...cartItem, quantity: cartItem.quantity - 1}
                    : cartItem
            );
            set({cartItems: newCartItems})
            toast.success("Quantity decreased")
        },
        clearCart: () => set({cartItems: []})
    }), {
        name: "cart-storage",
        storage: createJSONStorage(() => localStorage)
    }

))

export default useCart;