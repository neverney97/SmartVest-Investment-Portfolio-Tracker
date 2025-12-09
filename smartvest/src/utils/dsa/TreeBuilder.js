/**
 * Converts a flat array of assets into a nested tree structure
 * based on the 'groupPath' property.
 * * @param {Array} asseets - Array of asset objects
 * @returns {objects} Root node of the tree
 */
export const buildPortfolioTree = (assets) => {
    const root = { name: "All Assets", children: {}, assets: [], totalValue: 0};

    assets.forEach(asset => {
        let currentNode = root;

        // Calculate raw value for aggregation
        const assetValue = (asset.quantity * asset.lastPrice);
        
        
        // Traverse the path: e.g., ["Storcks", "Tech", "US"]
        // If path is missing, default to ["Uncategorized"]
        const path = asset.groupPath || ["Uncategorized"];

        path.forEach(folder => {
            if(!currentNode.children[folder]) {
                currentNode.children[folder] = {
                    name: folder,
                    children: {},
                    assets: [],
                    totalValue: 0
                };
            }
            currentNode = currentNode.children[folder];
            currentNode.totalValue += assetValue;
        });

        // Add asset to the laf node
        currentNode.assets.push(asset);
    });

    return root;
};