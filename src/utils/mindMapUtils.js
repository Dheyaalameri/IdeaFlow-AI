export const addChildrenToNode = (node, targetId, children) => {
    if (node.id === targetId) {
        return { ...node, children: [...(node.children || []), ...children] };
    }
    if (node.children) {
        return {
            ...node,
            children: node.children.map((child) => addChildrenToNode(child, targetId, children))
        };
    }
    return node;
};
