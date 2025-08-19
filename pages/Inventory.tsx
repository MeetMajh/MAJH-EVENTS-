
import React, { useState, useEffect } from 'react';
import mockApi from '../services/mockApiService';
import { InventoryItem } from '../types';
import Button from '../components/common/Button';
import Icon from '../components/icons/Icon';
import Modal from '../components/common/Modal';

const Inventory: React.FC = () => {
    const [inventory, setInventory] = useState<InventoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        setLoading(true);
        mockApi.fetchInventory().then(data => {
            setInventory(data);
            setLoading(false);
        });
    }, []);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-white">Inventory Management</h2>
                <Button variant="primary" leftIcon={<Icon name="plus" className="w-4 h-4" />} onClick={openModal}>
                    Add New Item
                </Button>
            </div>
            
            <div className="bg-neutral-800 rounded-lg overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-neutral-700 text-xs text-neutral-400 uppercase tracking-wider">
                        <tr>
                            <th className="p-4">Item Name</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Stock</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-700">
                        {loading ? (
                            <tr><td colSpan={5} className="p-4 text-center">Loading inventory...</td></tr>
                        ) : (
                            inventory.map(item => (
                                <tr key={item.id} className="hover:bg-neutral-700/50">
                                    <td className="p-4 flex items-center">
                                        <img src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded-md object-cover mr-4" />
                                        <span className="font-medium text-white">{item.name}</span>
                                    </td>
                                    <td className="p-4">{item.category}</td>
                                    <td className="p-4">${item.price.toFixed(2)}</td>
                                    <td className="p-4">{item.stock}</td>
                                    <td className="p-4 text-right">
                                        <Button variant="secondary" size="sm">Edit</Button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal} title="Add New Inventory Item">
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-neutral-300">Item Name</label>
                        <input type="text" className="mt-1 block w-full bg-neutral-700 border-neutral-600 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary" />
                    </div>
                    {/* Add more form fields for category, price, stock etc. */}
                    <div className="flex justify-end space-x-3 pt-4">
                        <Button type="button" variant="secondary" onClick={closeModal}>Cancel</Button>
                        <Button type="submit" variant="primary">Save Item</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Inventory;
