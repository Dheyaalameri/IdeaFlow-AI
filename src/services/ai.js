import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
let genAI = null;
let model = null;

if (API_KEY) {
    genAI = new GoogleGenerativeAI(API_KEY);
    model = genAI.getGenerativeModel({ model: "gemini-pro" });
} else {
    console.warn("No Gemini API key found. Using mock mode.");
}

// Mock Data Generators
const generateMockMindMap = (topic) => ({
    id: "root",
    label: topic,
    children: [
        {
            id: "1",
            label: "History & Origins",
            children: []
        },
        {
            id: "2",
            label: "Core Concepts",
            children: [
                { id: "2-1", label: "Idea 1", children: [] },
                { id: "2-2", label: "Idea 2", children: [] }
            ]
        },
        {
            id: "3",
            label: "Applications",
            children: []
        },
        {
            id: "4",
            label: "Future Trends",
            children: []
        }
    ]
});

const generateMockSubNodes = (label) => [
    { id: `${Date.now()}-1`, label: `Detail about ${label} 1`, children: [] },
    { id: `${Date.now()}-2`, label: `Detail about ${label} 2`, children: [] },
    { id: `${Date.now()}-3`, label: `Detail about ${label} 3`, children: [] },
];

export const generateMindMap = async (topic) => {
    if (!model) {
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate delay
        return generateMockMindMap(topic);
    }

    try {
        const prompt = `Generate a hierarchical mind map for the topic "${topic}". 
    Return ONLY a valid JSON object with the following recursive structure:
    {
      "id": "root",
      "label": "${topic}",
      "children": [
        { "id": "unique_id", "label": "Subtopic", "children": [] }
      ]
    }
    Make sure the "children" array contains 3-5 subtopics. 
    Ensure all IDs are unique strings.
    Do not wrap the JSON in markdown code blocks.`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const cleanText = text.replace(/```json|```/g, '').trim();
        return JSON.parse(cleanText);
    } catch (error) {
        console.error("Gemini API Error:", error);
        // Fallback to mock if API fails
        return generateMockMindMap(topic);
    }
};

export const expandNode = async (nodeLabel) => {
    if (!model) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        return generateMockSubNodes(nodeLabel);
    }

    try {
        const prompt = `Generate 3-5 sub-concepts for the topic "${nodeLabel}" to expand a mind map.
    Return ONLY a valid JSON array of objects with this structure:
    [
      { "id": "unique_id_based_on_label", "label": "Sub-concept", "children": [] }
    ]
    Ensure IDs are unique.
    Do not wrap the JSON in markdown code blocks.`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const cleanText = text.replace(/```json|```/g, '').trim();
        return JSON.parse(cleanText);
    } catch (error) {
        console.error("Gemini API Error (Expansion):", error);
        return generateMockSubNodes(nodeLabel);
    }
};
