var layoutInfo = {
    startTab: "none",
    startNavTab: "tree-tab",
	showTree: true,

    treeLayout: ""

    
}


// A "ghost" layer which offsets other layers in the tree
addNode("blank", {
    layerShown: "ghost",
}, 
)


addLayer("tree-tab", {
    tabFormat: [
        ["display-text",
        function() { return 'You have <b>' + format(player.points) + '</b> ' + modInfo.pointsName },
        { "color": "#ffffff", "font-size": "24px" }],
        ["display-text",
        function() { return '(' + format(getPointGen().times(1/100)) + '/sec)' },
        { "color": "#ffffff", "font-size": "16px" }],
        "blank",
        "blank",
        "blank",
        ["tree", function() {return (layoutInfo.treeLayout ? layoutInfo.treeLayout : TREE_LAYERS)}],
    ],
    previousTab: "",
    leftTab: true,
})