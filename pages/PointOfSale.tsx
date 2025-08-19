
import React, { useState, useEffect } from 'react';
import mockApi from '../services/mockApiService';
import { InventoryItem, InventoryCategory, CartItem } from '../types';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Icon from '../components/icons/Icon';

const categories = Object.values(InventoryCategory);

const PointOfSale: React.FC = () => {
    const [inventory, setInventory] = useState<InventoryItem[]>([]);
    const [filteredInventory, setFilteredInventory] = useState<InventoryItem[]>([]);
    const [activeCategory, setActiveCategory] = useState<InventoryCategory | 'All'>('All');
    const [cart, setCart] = useState<CartItem[]>([]);

    useEffect(() => {
        mockApi.fetchInventory().then(data => {
            setInventory(data);
            setFilteredInventory(data);
        });
    }, []);

    useEffect(() => {
        if (activeCategory === 'All') {
            setFilteredInventory(inventory);
        } else {
            setFilteredInventory(inventory.filter(item => item.category === activeCategory));
        }
    }, [activeCategory, inventory]);
    
    const addToCart = (item: InventoryItem) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(cartItem => cartItem.item.id === item.id);
            if (existingItem) {
                return prevCart.map(cartItem => 
                    cartItem.item.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
                );
            }
            return [...prevCart, { item, quantity: 1 }];
        });
    };

    const updateQuantity = (itemId: string, newQuantity: number) => {
        if (newQuantity <= 0) {
            setCart(prevCart => prevCart.filter(cartItem => cartItem.item.id !== itemId));
        } else {
            setCart(prevCart => prevCart.map(cartItem => 
                cartItem.item.id === itemId ? { ...cartItem, quantity: newQuantity } : cartItem
            ));
        }
    };
    
    const total = cart.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);

    return (
        <div className="flex h-[calc(100vh-10rem)] gap-6">
            {/* Product Grid */}
            <div className="flex-1 flex flex-col">
                <div className="flex-shrink-0 mb-4">
                    <div className="flex space-x-2 p-1 bg-neutral-700 rounded-lg">
                        <button onClick={() => setActiveCategory('All')} className={`px-4 py-2 text-sm font-semibold rounded-md flex-1 transition ${activeCategory === 'All' ? 'bg-brand-primary text-white' : 'text-neutral-300'}`}>All</button>
                        {categories.map(cat => (
                           <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2 text-sm font-semibold rounded-md flex-1 transition ${activeCategory === cat ? 'bg-brand-primary text-white' : 'text-neutral-300'}`}>
                               {cat}
                           </button>
                        ))}
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {filteredInventory.map(item => (
                        <Card key={item.id} className="p-0 text-center cursor-pointer hover:bg-neutral-700 transition" onClick={() => addToCart(item)}>
                            <img src={item.imageUrl} alt={item.name} className="w-full h-24 object-cover rounded-t-lg" />
                            <div className="p-2">
                                <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                                <p className="text-xs text-brand-accent">${item.price.toFixed(2)}</p>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Cart */}
            <div className="w-96 flex-shrink-0 bg-neutral-800 rounded-lg flex flex-col">
                <h3 className="text-xl font-bold p-4 border-b border-neutral-700 text-white">Current Order</h3>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {cart.length === 0 ? (
                        <p className="text-neutral-400 text-center mt-8">Cart is empty</p>
                    ) : (
                        cart.map(({item, quantity}) => (
                           <div key={item.id} className="flex items-center">
                               <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-md object-cover"/>
                               <div className="ml-3 flex-1">
                                   <p className="text-sm font-semibold text-white">{item.name}</p>
                                   <p className="text-xs text-neutral-400">${item.price.toFixed(2)}</p>
                               </div>
                               <div className="flex items-center bg-neutral-700 rounded-md">
                                   <button onClick={() => updateQuantity(item.id, quantity - 1)} className="px-2 py-1 text-white">-</button>
                                   <span className="px-2 text-white">{quantity}</span>
                                   <button onClick={() => updateQuantity(item.id, quantity + 1)} className="px-2 py-1 text-white">+</button>
                               </div>
                               <p className="ml-4 w-16 text-right font-semibold text-white">${(item.price * quantity).toFixed(2)}</p>
                           </div>
                        ))
                    )}
                </div>
                <div className="p-4 border-t border-neutral-700 space-y-4">
                    <div className="flex justify-between text-lg">
                        <span className="font-semibold text-white">Total</span>
                        <span className="font-bold text-brand-accent">${total.toFixed(2)}</span>
                    </div>
                    <Button variant="primary" className="w-full text-lg py-3" disabled={cart.length === 0} onClick={() => alert('Checkout simulation! Total: $' + total.toFixed(2))}>
                        Checkout
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default PointOfSale;
