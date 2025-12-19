import { createContext, useContext, useState, useCallback } from 'react';
import { generateMindMap, expandNode as fetchSubNodes } from '../services/ai';
import { addChildrenToNode } from '../utils/mindMapUtils';

const MindMapContext = createContext();

export const MindMapProvider = ({ children }) => {
    const [mindMapData, setMindMapData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const createMap = useCallback(async (topic) => {
        setLoading(true);
        setError(null);
        try {
            const data = await generateMindMap(topic);
            setMindMapData(data);
        } catch (err) {
            setError("Failed to generate mind map. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    const expandNode = useCallback(async (nodeId, nodeLabel) => {
        setLoading(true);
        try {
            const newChildren = await fetchSubNodes(nodeLabel);
            setMindMapData(prevData => addChildrenToNode(prevData, nodeId, newChildren));
        } catch (err) {
            console.error("Failed to expand node", err);
        } finally {
            setLoading(false);
        }
    }, []);

    return (
        <MindMapContext.Provider value={{ mindMapData, loading, error, createMap, expandNode }}>
            {children}
        </MindMapContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useMindMap = () => useContext(MindMapContext);
