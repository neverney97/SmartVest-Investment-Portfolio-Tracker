import React, { useEffect, useState } from 'react';
import { X, PlusCircle, TrendingUp, TrendingDown, RefreshCw, Loader2, DollarSign, Zap, Save, Trash2, Edit } from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, addDoc, collection, updateDoc, doc, deleteDoc, onSnapshot, query } from 'firebase/firestore';


const SnapShotCard = ({ title, assets, isGainers = true}) => {
    // Determine styling based on gainers or losers
    const colorClass = isGainers ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-red-500/10 border-red-500 text-red-400';
    // Determine icon based on gainers or losers
    const icon = isGainers ? <TrendingUp size={16} /> : <TrendingDown size={16} />;

    return (
        <div className={`rounded-xl border p-5 transition-shadow shadow-lg ${colorClass}`}>
            <div className='flex justify-between items-start mb-4'>
                <h3 className='font-semibold text-lg flex items-center gap-2 text-white'>
                    {icon} {title}
                </h3>
                <span>

                </span>
            </div>
            <div className='space-y-3'>
                {assets.map((asset) => (
                    <div key={asset.id} className='flex justify-between items-center p-2 rounded transition-colors hover:bg-gray-800'>
                        <div className='flex items-center gap-3'>
                            <div className='w-8 h-8 rounded bg-gray-800 flex items-center justify-center font-bold text-xs border border-gray-700'>
                                {asset.symbol}
                            </div>
                            <div>
                                <div className='text-white text-sm font-medium'>
                                    {asset.name}
                                </div>
                                <div className='text-gray-500 text-xs'>
                                    {asset.tags?.join(', ') || 'N/A'}
                                </div>
                            </div>
                            <div className='text-right'>
                                <div className={`font-bold text-sm ${asset.gainPercentage >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                    {asset.gainPercentage.toFixed(2)}%
                                </div>
                                <div className='text-gray-500 text-xs'>
                                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(asset.currencyValue)}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                {assets.length === 0 && <p className='text-gray-500 text-center py-4'>No data to display snapshot.</p>}
            </div>
        </div>
    );

};

export default SnapShotCard;