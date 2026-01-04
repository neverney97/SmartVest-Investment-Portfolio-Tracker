import { useState } from 'react';
import { Loader2, DollarSign, Zap } from 'lucide-react';
import { auth } from '../config/firebase';



const SideBar = ({ portfolioTree, isLoading }) => {
    // State to track which group is open
    const [openGroup, setOpenGroup] = useState('root');

    // Function to render the tree recursively
    const renderTree = (node) => {
        if (!node) return null;

        // Determine if the current node is the one being viewed
        const isCurrent = node.id === openGroup;
        // Check if the node has children
        const hasChildren = Object.keys(node.children).length > 0;
        // Format total value
        const totalValue = new Intl.NumberFormat('en-US', { Style: 'currency', currency: 'USD' }).format(node.totalValue);

        return (
            <div key={node.id} className='w-full'>
                <button 
                onClick={() => hasChildren && setOpenGroup(isCurrent ? null : node.id)} 
                className={`flex items-center justify-between w-full text-left p-2 rounded-lg transition-all ${
                        isCurrent ? 'bg-emerald-600/20 text-emerald-300' : 'text-gray-400 hover:bg-gray-700'
                    }`}
                >
                    <div className='flex items-center gap-2'>
                        {hasChildren ? (
                            <span className='w-4 h-4 flex items-center justify-center'>
                                {isCurrent ? <svg xmlns="http://www.w3.org/2000/svg" className='h-4 w-4' viewBox='0 0 20 20' fill='currentColor'><path fillRule="evenodd" d='M5.293 7.293a1 1 0 011.414 0L10 10.58613.293-3.293a1 1 0 111.414 1.4141-4 4a1 1 0 01-1.414 01-4-4a1 1 0 010-1.414z' clipRule="evenodd" /> </svg> : <svg xmlns='http://www.w3.org/2000/svg' className='h-4 w-4' viewBox='0 0 20 20' fill='currentColor'><path fillRule='evenodd' d='M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.41414 4a1 1 0 010 1.4141-4 4a1 1 0 01-1.414 0z' clipRule="evenodd" /></svg>}
                            </span>
                        ) : (
                            <span className="w-4 h-4 flex items-center justify-center"><DollarSign size={14} className="text-gray-500" /></span>
                        )}
                        <span className='font-medium text-sm'>
                            {node.name}
                        </span>
                    </div>
                    <span className='text-xs font-mono'>
                        {totalValue}
                    </span>

                </button>

                {/* Render Children*/}
                {isCurrent && hasChildren && (
                    <div className={`ml-3 pl-2 border-1 border-gray-700 space-y-1 transition-all duration-300`}>
                        {Object.values(node.children).map(child => (
                            <div key={child.id}>
                                {renderTree(child)}
                            </div>
                        ))}
                    </div>

                )}

            </div>
        );
    };

    return (
        <aside className='w-64 bg-gray-900 border-r border-gray-800 flex-shrink-0 flex flex-col h-full overflow-y-auto pt-4'>
            <div className='p-4 border-b border-gray-800 flex items-center gap-3'>
                <div className='w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-400 font-bold'>
                    <Zap size={18} />
                </div>
                <span className='text-xl font-bold text-white tracking-tight'>SmartVest</span>
            </div>

            <div>
                <div className='text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3'>
                    Portfolio Groups (Tree)
                </div>
                {isLoading && (
                    <div className='flex items-center text-gray-500 mt-4'>
                        <Loader2 size={16} className='animate-spin mr-2' /> Loading Assets...
                    </div>
                )}
                {portfolioTree && renderTree(portfolioTree)}
            </div>

            <div>
                User ID: {auth.currentUser?.uid || "N/A"}
            </div>
        </aside>
    );
};

export default SideBar;