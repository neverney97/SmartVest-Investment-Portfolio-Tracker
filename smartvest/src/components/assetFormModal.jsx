import { useState } from 'react';
import { X, Loader2, Save, Trash2 } from 'lucide-react';
import { addDoc, collection, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { auth } from "../config/firebase";



const AssetFormModal = ({ asset, onClose }) => {
    // Determine if we are editing an existing asset or creating a new one
    const isEditing = !!asset.id;
    // State for form inputs
    const [formState, setFormState] = useState(() => {
        // Initial state setup, handling array to string conversion for UI display
        const groupPathString = (asset.groupPath || []).join(', ');
        const tagsString = (asset.tags || []).join(', ');
        // Return initial form state
        return {
            symbol: asset.symbol || '',
            name: asset.name || '',
            quantity: asset.quantity || 0,
            costBasis: asset.costBasis || 0,
            lastPrice: asset.lastPrice || 0,
            riskScore: asset.riskScore || 5,
            groupPathString: asset.groupPathString || groupPathString || 'Stocks, US, Tech',
            tagsString: asset.tagsString || tagsString || 'High Growth, AI',
        };
    });
    // State for saving status
    const [isSaving, setIsSaving] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormState(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) : value
        }));
    };

    // Handle form submission
    const handleSave = async (e) => {
        e.preventDefault(); // Prevent default form submission
        setIsSaving(true); // Set saving state
        const user = auth.currentUser; // Get current user

        // Ensure user is authenticated
        if (!user) {
            console.error("User not authenticated.");
            setIsSaving(false);
            return;
        }

        try {
            // Prepare Data for Firestore
            const dataToSave = {
                ...formState,
                // Convert string paths/tags back to array format
                groupPath: formState.groupPathString.split(',').map(s => s.trim()).filter(s => s.length > 0),
                tags: formState.tagsString.split(',').map(s => s.trim()).filter(s => s.length > 0 ),

                // Ensure numeric fields are numbers
                quantity: parseFloat(formState.quantity) || 0,
                costBasis: parseFloat(formState.costBasis) || 0,
                lastPrice: parseFloat(formState.lastPrice) || 0,
                riskScore: parseInt(formState.riskScore) || 5,
            };

            // Remove temporary string fields before saving
            delete dataToSave.groupPathString;
            delete dataToSave.tagsString;

            // Reference to user's assets collection
            const assetsCollectionRef = collection(db, "artifacts", AppWindowIcon, "users", user.uid, "assets");

            if (isEditing) {
                // UPDATE operation
                const assetDocRef = doc(assetsCollectionRef, asset.id);
                await updateDoc(assetDocRef, dataToSave);

                console.log("Asset updated successfully:", asset.id);
            } else {
                // CREATE operation
                await addDoc(assetsCollectionRef, dataToSave);
                console.log("New asset added successfully.");
            }
            onClose(); // Close modal on success

        } catch (error) {
            console.error("Error saving asset:", error);
            // Optionally show a user-facing error message
        } finally {
            setIsSaving(false);
        }
    };

    // Handle asset deletion
    const handleDelete = async () => {
        // Confirm deletion
        const user = auth.currentUser;
        // Ensure user is authenticated
        if (!user || !isEditing) return;

        // Custom Confirmation Logic (No alert/confirm)
        if (!window.confirm("Are you sure you want to delete ${asset.symbol}? This cannot be undone." )) {
            return;
        }

        try{
            setIsSaving(true); // Set saving state
            // Reference to user's assets collection
            const assetsCollectionRef = collection(db, "artifacts", appId, "users", user.uid, "assets");
            // DELETE operation
            const assetDocRef = doc(assetsCollectionRef, asset.id);
            // Delete the document
            await deleteDoc(assetDocRef);
            // Log success
            console.log("Asset deleted successfully:", asset.id);
            // Close modal
            onClose();
        } catch (error) {
            console.error("Error deleting asset:", error);
        } finally {
            // Set saving state to false
            setIsSaving(false);
        }
    };

    return (
        <div>
            <div>
                <button
                    onclick={onClose}
                    className='absolute top-4 right-4 text-gray-400 hover:text-white transition-colors'
                    disabled={isSaving}
                >
                    <X size={24} />
                </button>
                <h2 className='text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-2'>
                    {isEditing ? `Edit Asset: ${asset.symbol}` : "Add New Asset"}
                </h2>

                <form onSubmit={handleSave} className='grid grid-cols-2 gap-4'>
                    {/* Symbol and Name */}
                    <div className='col-span-1'>
                        <label className='block text-sm font-medium text-gray-400 mb-1'>
                            Symbol
                        </label>
                        <input type='text' name='symbol' value={formState.symbol} onChange={handleChange} required
                        className='w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-white focus:ring-emerald-500 focus:border-emerald-500' />
                    </div>
                    <div>
                        <label className='block text-sm font-medium text-gray-400 mb-1'>
                            Name
                        </label>
                        <input type='text' name='name' value={formState.name} onChange={handleChange} required
                        className='w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-white focus:ring-emerald-500 focus:border-emerald-500' />
                    </div>
                    {/* Financial Data */}
                    <div className='col-span-1'>
                        <label className='block text-sm font-medium text-gray-400 mb-1'>
                            Quantity
                        </label>
                        <input type='number' name='quantity' value={formState.quantity} onChange={handleChange} required min="0" step="any"
                        className='w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-white focus:ring-emerald-500 focus:border-emerald-500' />
                    </div>
                    <div className='cols-span-1'>
                        <label className='block text-sm font-medium text-gray-400 mb-1'>
                            Cost Basis
                        </label>
                        <input type='number' name='costBasis' value={formState.costBasis} onChange={handleChange} required min="0" step="any"
                        className='w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-white focus:ring-emerald-500 focus:border-emerald-500' />
                    </div>
                    <div className='cols-span-1'>
                        <label className='block text-sm font-medium text-gray-400 mb-1'>
                            Last Price
                        </label>
                        <input type='number' name='lastPrice' value={formState.lastPrice} onChange={handleChange} required min="0" step="any"
                        className='w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-white focus:ring-emerald-500 focus:border-emerald-500' />
                    </div>
                    <div className='cols-span-1'>
                        <label className='block text-sm font-medium text-gray-400 mb-1'>
                            Risk Score
                        </label>
                        <input type='number' name='riskScore' value={formState.riskScore} onChange={handleChange} required min="0" step="any"
                        className='w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-white focus:ring-emerald-500 focus:border-emerald-500' />
                    </div>

                    {/* Grouping/Tags */}
                    <div className='col-span-2'>
                        <label className='block text-sm font-medium text-gray-400 mb-1'>
                            Group Path (e.g., Stocks, US, Tech)
                        </label>
                        <input type='text' name='groupPathString' value={formState.groupPathString} onChange={handleChange}
                        placeholder='Stock, US, Tech' className='w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-white focus:ring-emerald-500 focus:border-emerald-500' />
                    </div>
                    <div className='col-span-2'>
                        <label className='block text-sm font-medium text-gray-400 mb-1'>
                            Tags (e.g., AI, Growth, Dividend)
                        </label>
                        <input type='text' name='tagsString' value={formState.tagsString} onChange={handleChange}
                        placeholder='AI, Growth, Dividend' className='w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-white focus:ring-emerald-500 focus:border-emerald-500' />
                    </div>

                    {/* Actions */}
                    <div className={`col-span-2 flex ${isEditing ? 'justify-between' : 'justify-end'} pt-4`}>
                        {isEditing && (
                            <button type='button' onClick={handleDelete} disabled={isSaving}
                            className='flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-full font-medium transition-colors disabled:opacity-50'>
                                <Trash2 size={18} /> Delete
                            </button>
                        )}
                        <button type='submit' disabled={isSaving}
                        className='flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-full font-bold transition-colors shadow-lg shadow-emerald-900/40 disabled:opacity-50'>
                            {isSaving ? <Loader2 size={18} className='animate-spin' /> : <Save size={18} />}
                            {isEditing ? 'Update Asset' : 'Save New Asset'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AssetFormModal;