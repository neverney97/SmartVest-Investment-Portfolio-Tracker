import { create } from 'zustand';
import { Heap } from '../utils/dsa/Heap';
import { buildPortfolioTree } from '../utils/dsa/TreeBuilder';

// Comparators for our Heaps
const maxGainComparator = (a, b) => b.gainPercentage - a.gainPercentage;
const maxLossComaparator = (a, b) => a.gainPercentage - b.gainPercentage;

export const useStore = create((set) => ({
    assets: [],
    portfolioTree: null,
    topGainers: [],
    topLosers: [],
    isLoading: false,

    // Action to ingest raw data (called by Firebase listener)
    setAssets: (rawAssets) => {
        // 1. Calculate gains for every asset
        const processedAssets = rawAssets.map(asset => ({
            ...asset,
            currentValue: asset.quantity * asset.lastPrice,
            gainPercentage: ((asset.lastPrice - asset.costBasis) / asset.costBasis) * 100
        }));

        // 2. Build the Tree
        const tree = buildPortfolioTree(processedAssets);

        // 3. Build the Heaps for Snapshots
        const maxHeap = new Heap(maxGainComparator);
        const minHeap = new Heap(maxLossComparator);

        processedAssets.forEach(a => {
            maxHeap.insert(a);
            minHeap.insert(a);
        });

        //Extract top 5 from each heap
        const gainers = [];
        const losers = [];
        for(let i=0; i<5; i++) {
            const g = maxHeap.extract();
            const l = minHeap.extract();
            if(g) gainers.push(g);
            if(l) losers.push(l);
        }

        // 4. Update the store
        set({
            assets: processedAssets,
            portfolio: tree,
            topGainers: gainers,
            topLosers: losers,
            isLoading: false
        });
    },

    setLoading: (loading) => set({ isLoading: loading})
}));