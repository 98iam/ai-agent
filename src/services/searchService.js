// Placeholder for Search Service
// In the future, this will call the real AI API

const MOCK_ANSWER = {
    answer: `Solid-state batteries (SSBs) represent a significant leap forward for electric vehicle (EV) technology, primarily impacting range through higher energy density.

Unlike traditional lithium-ion batteries that use liquid electrolytes, SSBs utilize a solid electrolyte. This structural change allows for:

*   **Increased Energy Density:** SSBs can store more energy in the same amount of space, potentially increasing EV range by **50% to 80%** compared to current best-in-class lithium-ion packs.
*   **Faster Charging:** The stability of solid electrolytes allows for faster ion movement, potentially enabling 0-80% charge times in under 15 minutes.
*   **Weight Reduction:** Lower cooling requirements mean lighter packs.

However, mass adoption faces hurdles in manufacturing scalability and cost.`,
    sources: [
        { title: "Solid-state battery breakthrough 2024", source: "TechCrunch" },
        { title: "Electrolyte interface stability analysis", source: "Nature Energy" }
    ]
};

export const search = async (query) => {
    console.log("Searching for:", query);
    // Simulate API latency
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(MOCK_ANSWER);
        }, 1500);
    });
};
