import { collection, addDoc, getDocs, deleteDoc, writeBatch, doc } from "firebase/firestore";
import { db, auth } from "../../config/firebase";

const DUMMY_ASSETS = [
    {
        symbol: "NVDA",
        name: "NVIDIA Corp",
        quantity: 50,
        costBasis: 120.00,
        lastPrice: 485.00, // Massive gain
        riskScore: 8,
        groupPath: ["Stocks", "US", "Tech"],
        tags: ["High Growth", "AI", "Semiconductor"]
    },
    {
        symbol: "GCB",
        name: "GCB Bank Ltd (Ghana)",
        quantity: 100,
        costBasis: 4.50,
        lastPrice: 9.00, // Significant gain
        riskScore: 4,
        groupPath: ["Stocks", "Ghana", "Banking"],
        tags: ["Dividend", "Blue Chip"]
    },
    {
        symbol: "AAPL",
        name: "Apple Inc",
        quantity: 100,
        costBasis: 150.00,
        lastPrice: 175.00, // Moderate gain
        riskScore: 4,
        groupPath: ["Stocks", "US", "Tech"],
        tags: ["Blue Chip", "Consumer Electronics"]
    },
    {
        symbol: "INTC",
        name: "Intel Corporation",
        quantity: 200,
        costBasis: 55.00,
        lastPrice: 32.50, // Abysmal loss
        riskScore: 6,
        groupPath: ["Stocks", "US", "Tech"],
        tags: ["Semiconductor", "Turnaround"]
    },
    {
        symbol: "EGH",
        name: "Ecobank Ghana PLC",
        quantity: 150,
        costBasis: 9.00,
        lastPrice: 24.09,
        riskScore: 2,
        groupPath: ["Stocks", "Ghana", "Banking"],
        tags: ["Pan-African", "Dividend"]
    },
    {
        symbol: "VTI",
        name: "Vanguard Total Stock",
        quantity: 30,
        costBasis: 200.00,
        lastPrice: 220.00,
        riskScore: 2,
        groupPath: ["ETFs", "Index Funds"],
        tags: ["Safe", "Diversified"]
    },
    {
        symbol: "BTC",
        name: "Bitcoin",
        quantity: 0.5,
        costBasis: 65000.00,
        lastPrice: 110000.00,
        riskScore: 10,
        groupPath: ["Crypto", "Layer 1"],
        tags: ["Volatile", "Digital Gold"]
    },
    {
        symbol: "TSLA",
        name: "Tesla Inc",
        quantity: 25,
        costBasis: 100.00,
        lastPrice: 240.00,
        riskScore: 9,
        groupPath: ["Stocks", "US", "Auto"],
        tags: ["EV", "Elon"]
    }
];

export const seedDatabase = async () => {
    // Get current user
    const user = auth.currentUser;

    // Ensure user is logged in
    if(!user) {
        console.error("❌ Must be logged in to seed data!");
        return;
    }

    try {
        console.log("🌱 Starting seed...");

        // 1. Clear existing assets for this user (Optional, but keeps it clean)
        const assetsRef = collection(db, "users", user.uid, "assets");
        const snapshot = await getDocs(assetsRef);

        // Use a batch for faster deletion/writing
        const batch = writeBatch(db);

        snapshot.docs.forEach((docSnap) => {
            batch.delete(doc(db, "users", user.uid, "assets", docSnap.id));
        });

        // 2. Add new dummy assets
        DUMMY_ASSETS.forEach((asset) => {
            const newDocRef = doc(collection(db, "users", user.uid, "assets"));
            batch.set(newDocRef, asset);
        });

        // Commit the batch
        await batch.commit();

        // 3. Log success
        console.log("✅ Database seeded successfully with SmartVest data!");

        // Optional: Alert user in UI (if applicable)
        alert("Database seeded! Refresh the page.");

    } catch(error) {
        console.error("Error seeding database:", error);
    }
};