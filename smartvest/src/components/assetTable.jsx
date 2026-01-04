import { useState } from 'react';
import { Edit } from 'lucide-react';

const AssetTable = ({ assets, onEdit }) => {
    const [sortBy, setSortBy] = useState('symbol');
    const [sortDirection, setSortDirection] = useState('asc');

    const handleSort = (key) => {
        if(sortBy === key) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(key);
            setSortDirection('asc');
        }
    };

    // In-memory sorting
    const sortedAssets = assets.slice().sort((a,b) => {
        const sortKey = sortBy === 'assetName' ? 'symbol' : sortBy;
        const aVal = a[sortKey];
        const bVal = b[sortKey];

        if (typeof aVal === 'string') {
            const comparison = aVal.localeCompare(bVal);
            return sortDirection === 'asc' ? comparison : -comparison;
        } else {
            const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
            return sortDirection === 'asc' ? comparison : -comparison;
        }
    });

    // Define the columns to ensure the table structure is correct (7 columns total)
    const columns = [
        { key: 'assetName', label: 'Asset', align: 'left' },
        { key: 'quantity', label: 'Qty', align: 'left' },
        { key: 'lastPrice', label: 'Price', align: 'right' },
        { key: 'gainPercentage', label: 'Gain %', align: 'right' },
        { key: 'currentValue', label: 'Value', align: 'right' },
        { key: 'riskScore', label: 'Risk', align: 'right' },
    ];

    const getSortIcon = (key) => {
        const iconKey = key === 'assetName' ? 'symbol' : key;

        if(sortBy !== iconKey) return <svg xmlns='http://www.w3.org/2000/svg' className='w-3 h-3 text-gray-600 group-hover:text-gray-400' viewBox='0 0 20 20' fill='currentColor'><path fillRule='evenodd' d='M10 3a1 1 0 01.707.29313 3a1 1 0 01-1.414 1.414L10 5.4141-2.293 2.293a1 1 0 01-1.414-1.41413-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.58612.293-2.293a1 1 0 011.414 1.4141-3 3a1  1 0 01-1.414 01-3-3a1 1 0 010-1.414z' clipRule='evenodd' /></svg>;
        return sortDirection === 'asc'
            ? <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-emerald-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414L10 12.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            : <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-emerald-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L10 7.414l-2.293 2.293a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>;
    };

    return (
        <div className='bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-xl'>
            <table className='w-full text-left border-collapse'>
                {/*Fixed the DOM nesting issue by moving text styles to thead and removing accidental whitespan */}
                <thead className='text-xs text-gray-400 uppercase tracking-wider'>
                    <tr className='bg-gray-800 border-b border-gray-800'>
                        {columns.map(({ key, label, align }) => {
                            <th key={key} className={`p-4 font-semibold cursor-pointer hover:text-white group text-${align}`}
                            onClick={() => handleSort(key === 'assetName' ? 'symbol' : key)}>
                                <span className='flex items-center' style={{ justifyContent: align === 'left' ? 'flex-start' : 'flex-end' }}>
                                    {label}
                                    <span className='ml-1'>
                                        {getSortIcon(key === 'assetname' ? 'symbol' : key)}
                                    </span>
                                </span>
                            </th>
                        })}
                        <th className='p-4 text-center'>

                        </th> {/* Actions column (7th column) */}
                    </tr>
                </thead>
                <tbody className='divide-y divide-gray-800 text-sm'>
                    {sortedAssets.map((asset) => (
                        <tr key={asset.id} className='hover:bg-gray-800/50 transition-color group'>
                            {/* Asset/Symbol (left) */}
                            <td className='p-4'>
                                <div className='flex items-center gap-3'>
                                    <div className='w-8 h-8 rounded bg-gray-700 flex items-center justify-center font-bold text-white text-xs border border-gray-600'>
                                        {asset.symbol}
                                    </div>
                                    <div className='text-white font-medium'>
                                        {asset.name}
                                    </div>
                                </div>
                            </td>
                            {/* 2. Quantity (left) */}
                            <td className='p-4 text-left text-gray-500 text-xs'>
                                {asset.quantity} shares
                            </td>
                            {/* 3. Last Price (Right) */}
                            <td className='p-4 text-right text-gray-300 text-mono'>
                                {new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD' }).format(asset.lastPrice)}
                            </td>
                            {/* 4. Gain % (Right) */}
                            <td>
                                <span className={`${asset.gainPercentage >= 0 ? 'text-emerald-400 bg-emerald-400/10' : 'text-red-400 bg-red-400/10'} px-2 py-0.5 rounded text-xs font-bold`}>
                                    {asset.gainPercentage.toFixed(2)}%
                                </span>
                            </td>
                            {/* 5. Current Value (Right) */}
                            <td className='p-4 text-right text-white font-medium '>
                                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(asset.currentValue)}
                            </td>
                            {/* 6. Risk Score (Right) */}
                            <td className='p-4 text-right'>
                                <div className='inline-flex gap-1'>
                                    {[...Array(10)].map((_, i) => (
                                        <div key={i} className={`w-2 h-2 rounded-full ${i < asset.riskScore ? (asset.riskScore > 7 ? 'bg-red-500' : asset.riskScore > 3 ? 'bg-orange-500' : 'bg-emerald-500') : 'bg-gray-700'}`}></div>
                                    ))}
                                </div>
                            </td>
                            {/* 7. Action Button (Center) */}
                            <td className='p-4 text-center'>
                                <button
                                onClick={() => onEdit(asset)}
                                className='text-gray-500 hover:text-emerald-400 transition-colors p-1 rounded-full hover:bg-gray-700'
                                >
                                    <Edit size={16} />
                                </button>
                            </td>
                        </tr>
                    ))}
                    {assets.length === 0 && (
                        <tr>
                            <td colSpan='7' className='p-10 text-center text-gray-500'>
                                No assets found in your portfolio. Click "Add New Asset" to get started!
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default AssetTable;