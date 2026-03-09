"use client";

import { createContext, useContext, useReducer, type ReactNode } from 'react';
import { type Product, formatPrice } from '@/data/products';

// ── Types ──

export interface CartItem {
    product: Product;
    size: string;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    isOpen: boolean;
}

type CartAction =
    | { type: 'ADD_ITEM'; product: Product; size: string; quantity?: number }
    | { type: 'REMOVE_ITEM'; productId: number; size: string }
    | { type: 'UPDATE_QUANTITY'; productId: number; size: string; quantity: number }
    | { type: 'CLEAR_CART' }
    | { type: 'OPEN_CART' }
    | { type: 'CLOSE_CART' }
    | { type: 'TOGGLE_CART' };

interface CartContextType {
    state: CartState;
    dispatch: React.Dispatch<CartAction>;
    // Derived helpers
    totalItems: number;
    subtotal: number;
    formattedSubtotal: string;
    addItem: (product: Product, size: string, quantity?: number) => void;
    removeItem: (productId: number, size: string) => void;
    updateQuantity: (productId: number, size: string, quantity: number) => void;
    clearCart: () => void;
    openCart: () => void;
    closeCart: () => void;
    toggleCart: () => void;
}

// ── Reducer ──

function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existingIndex = state.items.findIndex(
                (item) => item.product.id === action.product.id && item.size === action.size
            );

            if (existingIndex > -1) {
                // Increase quantity of existing item
                const updatedItems = [...state.items];
                updatedItems[existingIndex] = {
                    ...updatedItems[existingIndex],
                    quantity: updatedItems[existingIndex].quantity + (action.quantity || 1),
                };
                return { ...state, items: updatedItems, isOpen: true };
            }

            // Add new item
            return {
                ...state,
                items: [
                    ...state.items,
                    {
                        product: action.product,
                        size: action.size,
                        quantity: action.quantity || 1,
                    },
                ],
                isOpen: true,
            };
        }

        case 'REMOVE_ITEM':
            return {
                ...state,
                items: state.items.filter(
                    (item) => !(item.product.id === action.productId && item.size === action.size)
                ),
            };

        case 'UPDATE_QUANTITY': {
            if (action.quantity <= 0) {
                return cartReducer(state, {
                    type: 'REMOVE_ITEM',
                    productId: action.productId,
                    size: action.size,
                });
            }
            return {
                ...state,
                items: state.items.map((item) =>
                    item.product.id === action.productId && item.size === action.size
                        ? { ...item, quantity: action.quantity }
                        : item
                ),
            };
        }

        case 'CLEAR_CART':
            return { ...state, items: [] };

        case 'OPEN_CART':
            return { ...state, isOpen: true };

        case 'CLOSE_CART':
            return { ...state, isOpen: false };

        case 'TOGGLE_CART':
            return { ...state, isOpen: !state.isOpen };

        default:
            return state;
    }
}

// ── Context ──

const CartContext = createContext<CartContextType | null>(null);

const initialState: CartState = {
    items: [],
    isOpen: false,
};

export function CartProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = state.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );
    const formattedSubtotal = formatPrice(subtotal);

    const addItem = (product: Product, size: string, quantity?: number) =>
        dispatch({ type: 'ADD_ITEM', product, size, quantity });

    const removeItem = (productId: number, size: string) =>
        dispatch({ type: 'REMOVE_ITEM', productId, size });

    const updateQuantity = (productId: number, size: string, quantity: number) =>
        dispatch({ type: 'UPDATE_QUANTITY', productId, size, quantity });

    const clearCart = () => dispatch({ type: 'CLEAR_CART' });
    const openCart = () => dispatch({ type: 'OPEN_CART' });
    const closeCart = () => dispatch({ type: 'CLOSE_CART' });
    const toggleCart = () => dispatch({ type: 'TOGGLE_CART' });

    return (
        <CartContext.Provider
            value={{
                state,
                dispatch,
                totalItems,
                subtotal,
                formattedSubtotal,
                addItem,
                removeItem,
                updateQuantity,
                clearCart,
                openCart,
                closeCart,
                toggleCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart(): CartContextType {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
