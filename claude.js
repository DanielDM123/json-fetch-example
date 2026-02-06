// Fetch JSON data from the specified URL
const fetchDataClaude = async () => {
    const url = "https://corporatebs-generator.sameerkumar.website/";

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log("Claude data:", data['phrase']);
        return data['phrase'];
    } catch (error) {
        console.error("Error fetching data:", error);
    }
};

