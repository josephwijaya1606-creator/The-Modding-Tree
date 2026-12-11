addLayer("Christmasv1", {
    name: "Christmas",
    symbol: "C26",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#ededed",
    requires: new Decimal(1e1000),
    resource: "",
    baseResource: "Pumkins",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0,
    gainMult() {
        mult = new Decimal(0)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    tooltip() {return "Christmas 2026 v1"},
    row: "ghost",
    layerShown() {return true},
    tabFormat: [["tree", {0: {0: "Snow"}, 5: {0: "CD8"}, 6: {0: "CD7"}, 7: {0: "CD6"}, 8: {0: "CD5"}, 9: {0: "CD4"}, 10: {0: "CD3"}, 11: {0: "CD2"}, 12: {0: "CD1"}, 13: {0: "DTC"}}]],
    previousTab: "tree-tab",
    leftTab: true,
})

addLayer("Snow", {
    name: "Snow",
    symbol: "S",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        start: false,
    }},
    color: "#ededed",
    requires: new Decimal(0),
    resource: "Snow",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(0)
        if(player[this.layer].start) base = base.add(1)

        // Mult
        let mult = new Decimal(1)
        if(hasUpgrade("CD1", 11)) mult = mult.times(5)
        if(hasUpgrade("CD1", 12)) mult = mult.times(10)
        if(hasUpgrade("CD1", 13)) mult = mult.times(20)
        if(hasUpgrade("CD1", 14)) mult = mult.times(50)
        if(hasUpgrade("CD1", 15)) mult = mult.times(100)
        if(hasUpgrade("CD1", 21)) mult = mult.times(200)
        if(hasUpgrade("CD1", 22)) mult = mult.times(500)
        if(hasUpgrade("CD1", 23)) mult = mult.times(1e3)
            
        if(hasUpgrade("CD2", 11)) mult = mult.times(5)
        if(hasUpgrade("CD2", 12)) mult = mult.times(10)
        if(hasUpgrade("CD2", 13)) mult = mult.times(20)
        if(hasUpgrade("CD2", 14)) mult = mult.times(50)
        if(hasUpgrade("CD2", 15)) mult = mult.times(100)
        if(hasUpgrade("CD2", 21)) mult = mult.times(200)
        if(hasUpgrade("CD2", 22)) mult = mult.times(500)
            
        if(hasUpgrade("CD3", 11)) mult = mult.times(5)
        if(hasUpgrade("CD3", 12)) mult = mult.times(10)
        if(hasUpgrade("CD3", 13)) mult = mult.times(20)
        if(hasUpgrade("CD3", 14)) mult = mult.times(50)
        if(hasUpgrade("CD3", 15)) mult = mult.times(100)
        if(hasUpgrade("CD3", 21)) mult = mult.times(200)
            
        if(hasUpgrade("CD4", 11)) mult = mult.times(5)
        if(hasUpgrade("CD4", 12)) mult = mult.times(10)
        if(hasUpgrade("CD4", 13)) mult = mult.times(20)
        if(hasUpgrade("CD4", 14)) mult = mult.times(50)
        if(hasUpgrade("CD4", 15)) mult = mult.times(100)

        if(hasUpgrade("CD5", 11)) mult = mult.times(5)
        if(hasUpgrade("CD5", 12)) mult = mult.times(10)
        if(hasUpgrade("CD5", 13)) mult = mult.times(20)
        if(hasUpgrade("CD5", 14)) mult = mult.times(50)

        if(hasUpgrade("CD6", 11)) mult = mult.times(5)
        if(hasUpgrade("CD6", 12)) mult = mult.times(10)
        if(hasUpgrade("CD6", 13)) mult = mult.times(20)

        if(hasUpgrade("CD7", 11)) mult = mult.times(5.5)
        if(hasUpgrade("CD7", 12)) mult = mult.times(11)
            
        if(hasUpgrade("CD8", 11)) mult = mult.times(5)

        // Exp
        let Exp = new Decimal(1)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)

        return gain.times(100)
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return true},
    branches: ["DTC"],
    passiveGeneration() {
        let Gen = new Decimal(0.01)

        return Gen
    },
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Snow' },
        { "color": "#ffffff", "font-size": "24px" }],
        "blank",
        ["display-text",
        function() { return '+' + format(getResetGain(this.layer).times(0.01)) + ' Snow/s' },
        { "color": "#ffffff", "font-size": "16px" }],
        "blank",
        "blank",
        "clickables",
    ],
    clickables: {
        11: {
            title() {return "Start Christmas Event"},
            display() {return "start Gaining Snow and Unlock the First layer"},
            canClick() {return true},
            onClick() {
                player[this.layer].start = !player[this.layer].start
            },
            unlocked() {return !player[this.layer].start},
        },
    },
})

addLayer("DTC", {
    name: "Days Till Christmas",
    symbol: "DTC",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(13),
    }},
    color: "#00ff00",
    requires: new Decimal(10),
    resource: "Days Till Christmas",
    baseResource: "Snow",
    baseAmount() {return player['Snow'].points},
    type: "static",
    exponent: 0,
    gainMult() {
        mult = new Decimal(0.5)

        if(hasMilestone('DTC', 0)) mult = mult.times(5)
        if(hasMilestone('DTC', 1)) mult = mult.times(50)
        if(hasMilestone('DTC', 2)) mult = mult.times(500)
        if(hasMilestone('DTC', 3)) mult = mult.times(5e4)
        if(hasMilestone('DTC', 4)) mult = mult.times(5e6)
        if(hasMilestone('DTC', 5)) mult = mult.times(5e8)
        if(hasMilestone('DTC', 6)) mult = mult.times(5e12)
        if(hasMilestone('DTC', 7)) mult = mult.times(5e14)

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player['Snow'].start},
    resetsNothing: true,
    onPrestige(gain) {
        player[this.layer].points = player[this.layer].points.add(-2)
        player['Snow'].points = new Decimal(0)
        player['CD1'].points = new Decimal(0)
        player['CD1'].upgrades = []
        player['CD2'].points = new Decimal(0)
        player['CD2'].upgrades = []
        player['CD3'].points = new Decimal(0)
        player['CD3'].upgrades = []
        player['CD4'].points = new Decimal(0)
        player['CD4'].upgrades = []
        player['CD5'].points = new Decimal(0)
        player['CD5'].upgrades = []
        player['CD6'].points = new Decimal(0)
        player['CD6'].upgrades = []
        player['CD7'].points = new Decimal(0)
        player['CD7'].upgrades = []
        player['CD8'].points = new Decimal(0)
        player['CD8'].upgrades = []
    },
    prestigeButtonText() {return "Reset All Progress Above For -1 Days Till Christmas " + format(layers[this.layer].baseAmount()) + "/" + format(layers[this.layer].requires.times(layers[this.layer].gainMult()).times(2))},
    //canReset() {return player[this.layer].points.gt(13)},
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Days Till Christmas. Min = IRL Days Till Christmas' },
        { "color": "#ff0000", "font-size": "24px" }],
        ["display-text",
        function() { return 'Notice this is the old event so there is no reward.' },
        { "color": "#ededed", "font-size": "24px" }],
        "blank",
        "prestige-button",
        "blank",
        "blank",
        "milestones",
    ],
    milestones: {
        0: {
            requirementDescription() {return "12 Days Till Christmas"},
            effectDescription() {
                return 'Unlock "A partridge in a pear tree"'
            },
            done() { return player[this.layer].points.lte(12) },
        },
        1: {
            requirementDescription() {return "11 Days Till Christmas"},
            effectDescription() {
                return 'Unlock "Two turtle doves" and /5 CD1'
            },
            done() { return player[this.layer].points.lte(11) },
            unlocked() {return hasMilestone(this.layer, 0)},
        },
        2: {
            requirementDescription() {return "10 Days Till Christmas"},
            effectDescription() {
                return 'Unlock "Three French hens", /50 CD1, and /5 CD2'
            },
            done() { return player[this.layer].points.lte(10) },
            unlocked() {return hasMilestone(this.layer, 1)},
        },
        3: {
            requirementDescription() {return "9 Days Till Christmas"},
            effectDescription() {
                return 'Unlock "Four calling birds", /500 CD1, /50 CD2, and /5 CD3'
            },
            done() { return player[this.layer].points.lte(9) },
            unlocked() {return hasMilestone(this.layer, 2)},
        },
        4: {
            requirementDescription() {return "8 Days Till Christmas"},
            effectDescription() {
                return 'Unlock "Five gold rings", /50,000 CD1, /500 CD2, /50 CD3, and /5 CD4'
            },
            done() { return player[this.layer].points.lte(8) },
            unlocked() {return hasMilestone(this.layer, 3)},
        },
        5: {
            requirementDescription() {return "7 Days Till Christmas"},
            effectDescription() {
                return 'Unlock "Six geese a-laying", /5,000,000 CD1, /50,000 CD2, /500 CD3, /50 CD4, and /5 CD5'
            },
            done() { return player[this.layer].points.lte(7) },
            unlocked() {return hasMilestone(this.layer, 4)},
        },
        6: {
            requirementDescription() {return "6 Days Till Christmas"},
            effectDescription() {
                return 'Unlock "Seven swans a-swimming", /500,000,000 CD1, /5,000,000 CD2, /50,000 CD3, /500 CD4, /50 CD5, and /5 CD6'
            },
            done() { return player[this.layer].points.lte(6) },
            unlocked() {return hasMilestone(this.layer, 5)},
        },
        7: {
            requirementDescription() {return "5 Days Till Christmas"},
            effectDescription() {
                return 'Unlock "Eight maids a-milking", /5e12 CD1, /500,000,000 CD2, /5,000,000 CD3, /50,000 CD4, /500 CD5, /50 CD6, and /5 CD7'
            },
            done() { return player[this.layer].points.lte(5) },
            unlocked() {return hasMilestone(this.layer, 6)},
        },
        8: {
            requirementDescription() {return "4 Days Till Christmas"},
            effectDescription() {
                return 'The End Cuz This is The V1'
            },
            done() { return player[this.layer].points.lte(4) },
            unlocked() {return hasMilestone(this.layer, 7)},
        },
    },
    automate() {
        player[this.layer].unlocked = (player['Snow'].points.gte(10) || player[this.layer].points.lt(13))
    },
})

addLayer("CD1", {
    name: "A partridge in a pear tree",
    symbol: "CD1",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
		MAX: new Decimal(1),
    }},
    color: "#924200",
    requires: new Decimal(10),
    resource: "partridge in a pear tree",
    baseResource: "Snow",
    baseAmount() {return player['Snow'].points},
    type: "normal",
    exponent: 0.5,
    gainMult() {
        mult = new Decimal(1)
        
        if(hasMilestone('DTC', 1)) mult = mult.times(new Decimal(5).pow(-0.5))
        if(hasMilestone('DTC', 2)) mult = mult.times(new Decimal(50).pow(-0.5))
        if(hasMilestone('DTC', 3)) mult = mult.times(new Decimal(500).pow(-0.5))
        if(hasMilestone('DTC', 4)) mult = mult.times(new Decimal(5e4).pow(-0.5))
        if(hasMilestone('DTC', 5)) mult = mult.times(new Decimal(5e6).pow(-0.5))
        if(hasMilestone('DTC', 6)) mult = mult.times(new Decimal(5e8).pow(-0.5))
        if(hasMilestone('DTC', 7)) mult = mult.times(new Decimal(5e12).pow(-0.5))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return hasMilestone('DTC', 0)},
    branches: ["DTC"],
    passiveGeneration() {
        let Gen = new Decimal(0)

        if(hasUpgrade("CD5", 11)) Gen = new Decimal(1).times(player[this.layer].MAX.pow(-1))
        if(hasUpgrade("CD5", 13)) Gen = new Decimal(2).times(player[this.layer].MAX.pow(-1))

        if(player[this.layer].points.gte(player[this.layer].MAX.add(-1))) Gen = Gen.times(player[this.layer].points.times(-1).add(player[this.layer].MAX))

        return Gen
    },
    resetsNothing: true,
    autoUpgrade() {return hasUpgrade("CD5", 12)},
    onPrestige(gain) {
        if(gain.gt(player[this.layer].MAX.add(player[this.layer].points.times(-1)))) player[this.layer].points = player[this.layer].points.add(gain.times(-1).add(player[this.layer].MAX.add(player[this.layer].points.times(-1))))
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['Snow'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD2'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD2'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD3'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD3'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD4'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD4'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD6'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD6'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD7'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD7'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD8'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD8'].upgrades = []
    },
    canReset() {return player[this.layer].points.lt(player[this.layer].MAX) && player["Snow"].points.gte(layers[this.layer].requires.times(layers[this.layer].gainMult().pow(-2)))},
    prestigeButtonText() {return "Reset All Progress Above For +" + format(new Decimal.min(getResetGain(this.layer), player[this.layer].MAX.add(player[this.layer].points.times(-1)))) + " partridge in a pear tree MAX: 1<br><br>Next: " + format(getNextAt(this.layer, false)) + " Snow"},
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' partridge in a pear tree Max: ' + format(player[this.layer].MAX) },
        { "color": "#9dff00", "font-size": "24px" }],
        "blank",
        "prestige-button",
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Day 1",
            description() {
                return "x5 Snow"
            },
            cost: new Decimal(1),
        },
        12: {
            title: "Day 2",
            description() {
                return "x10 Snow"
            },
            cost: new Decimal(1),
            unlocked() {return hasMilestone('DTC', 1)},
        },
        13: {
            title: "Day 3",
            description() {
                return "x20 Snow"
            },
            cost: new Decimal(1),
            unlocked() {return hasMilestone('DTC', 2)},
        },
        14: {
            title: "Day 4",
            description() {
                return "x50 Snow"
            },
            cost: new Decimal(1),
            unlocked() {return hasMilestone('DTC', 3)},
        },
        15: {
            title: "Day 5",
            description() {
                return "x100 Snow"
            },
            cost: new Decimal(1),
            unlocked() {return hasMilestone('DTC', 4)},
        },
        21: {
            title: "Day 6",
            description() {
                return "x200 Snow"
            },
            cost: new Decimal(1),
            unlocked() {return hasMilestone('DTC', 5)},
        },
        22: {
            title: "Day 7",
            description() {
                return "x500 Snow"
            },
            cost: new Decimal(1),
            unlocked() {return hasMilestone('DTC', 6)},
        },
        23: {
            title: "Day 8",
            description() {
                return "x1,000 Snow"
            },
            cost: new Decimal(1),
            unlocked() {return hasMilestone('DTC', 7)},
        },
    },
    automate() {
        if(player[this.layer].points.gt(player[this.layer].MAX)) player[this.layer].points = player[this.layer].MAX
    },
})

addLayer("CD2", {
    name: "Turtle Doves",
    symbol: "CD2",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
		MAX: new Decimal(2),
    }},
    color: "#007e00",
    requires: new Decimal(10),
    resource: "Turtle Doves",
    baseResource: "Snow",
    baseAmount() {return player['Snow'].points},
    type: "normal",
    exponent: 0.5,
    gainMult() {
        mult = new Decimal(1)
        
        if(hasMilestone('DTC', 2)) mult = mult.times(new Decimal(5).pow(-0.5))
        if(hasMilestone('DTC', 3)) mult = mult.times(new Decimal(50).pow(-0.5))
        if(hasMilestone('DTC', 4)) mult = mult.times(new Decimal(500).pow(-0.5))
        if(hasMilestone('DTC', 5)) mult = mult.times(new Decimal(5e4).pow(-0.5))
        if(hasMilestone('DTC', 6)) mult = mult.times(new Decimal(5e6).pow(-0.5))
        if(hasMilestone('DTC', 7)) mult = mult.times(new Decimal(5e8).pow(-0.5))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return hasMilestone('DTC', 1)},
    branches: ["DTC"],
    passiveGeneration() {
        let Gen = new Decimal(0)

        if(hasUpgrade("CD5", 11)) Gen = new Decimal(1).times(player[this.layer].MAX.pow(-1))
        if(hasUpgrade("CD5", 13)) Gen = new Decimal(2).times(player[this.layer].MAX.pow(-1))

        if(player[this.layer].points.gte(player[this.layer].MAX.add(-1))) Gen = Gen.times(player[this.layer].points.times(-1).add(player[this.layer].MAX))

        return Gen
    },
    resetsNothing: true,
    autoUpgrade() {return hasUpgrade("CD5", 12)},
    onPrestige(gain) {
        if(gain.gt(player[this.layer].MAX.add(player[this.layer].points.times(-1)))) player[this.layer].points = player[this.layer].points.add(gain.times(-1).add(player[this.layer].MAX.add(player[this.layer].points.times(-1))))
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['Snow'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD3'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD3'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD4'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD4'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD6'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD6'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD7'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD7'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD8'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD8'].upgrades = []
    },
    canReset() {return player[this.layer].points.lt(player[this.layer].MAX) && player["Snow"].points.gte(layers[this.layer].requires.times(layers[this.layer].gainMult().pow(-2)))},
    prestigeButtonText() {return "Reset All Progress Above For +" + format(new Decimal.min(getResetGain(this.layer), player[this.layer].MAX.add(player[this.layer].points.times(-1)))) + " Turtle Doves MAX: 2<br><br>Next: " + format(getNextAt(this.layer, false)) + " Snow"},
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Turtle Doves Max: ' + format(player[this.layer].MAX) },
        { "color": "#00ff00", "font-size": "24px" }],
        "blank",
        "prestige-button",
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Day 2",
            description() {
                return "x5 Snow"
            },
            cost: new Decimal(1),
        },
        12: {
            title: "Day 3",
            description() {
                return "x10 Snow"
            },
            cost: new Decimal(2),
            unlocked() {return hasMilestone('DTC', 2)},
        },
        13: {
            title: "Day 4",
            description() {
                return "x20 Snow"
            },
            cost: new Decimal(2),
            unlocked() {return hasMilestone('DTC', 3)},
        },
        14: {
            title: "Day 5",
            description() {
                return "x50 Snow"
            },
            cost: new Decimal(2),
            unlocked() {return hasMilestone('DTC', 4)},
        },
        15: {
            title: "Day 6",
            description() {
                return "x100 Snow"
            },
            cost: new Decimal(2),
            unlocked() {return hasMilestone('DTC', 5)},
        },
        21: {
            title: "Day 7",
            description() {
                return "x200 Snow"
            },
            cost: new Decimal(2),
            unlocked() {return hasMilestone('DTC', 6)},
        },
        22: {
            title: "Day 8",
            description() {
                return "x500 Snow"
            },
            cost: new Decimal(2),
            unlocked() {return hasMilestone('DTC', 7)},
        },
    },
    automate() {
        if(player[this.layer].points.gt(player[this.layer].MAX)) player[this.layer].points = player[this.layer].MAX
    },
})

addLayer("CD3", {
    name: "French Hens",
    symbol: "CD3",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
		MAX: new Decimal(3),
    }},
    color: "#ff0000",
    requires: new Decimal(10),
    resource: "French Hens",
    baseResource: "Snow",
    baseAmount() {return player['Snow'].points},
    type: "normal",
    exponent: 0.5,
    gainMult() {
        mult = new Decimal(1)
        
        if(hasMilestone('DTC', 3)) mult = mult.times(new Decimal(5).pow(-0.5))
        if(hasMilestone('DTC', 4)) mult = mult.times(new Decimal(50).pow(-0.5))
        if(hasMilestone('DTC', 5)) mult = mult.times(new Decimal(500).pow(-0.5))
        if(hasMilestone('DTC', 6)) mult = mult.times(new Decimal(5e4).pow(-0.5))
        if(hasMilestone('DTC', 7)) mult = mult.times(new Decimal(5e6).pow(-0.5))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return hasMilestone('DTC', 2)},
    branches: ["DTC"],
    passiveGeneration() {
        let Gen = new Decimal(0)

        if(hasUpgrade("CD5", 11)) Gen = new Decimal(1).times(player[this.layer].MAX.pow(-1))
        if(hasUpgrade("CD5", 13)) Gen = new Decimal(2).times(player[this.layer].MAX.pow(-1))

        if(player[this.layer].points.gte(player[this.layer].MAX.add(-1))) Gen = Gen.times(player[this.layer].points.times(-1).add(player[this.layer].MAX))

        return Gen
    },
    resetsNothing: true,
    autoUpgrade() {return hasUpgrade("CD5", 12)},
    onPrestige(gain) {
        if(gain.gt(player[this.layer].MAX.add(player[this.layer].points.times(-1)))) player[this.layer].points = player[this.layer].points.add(gain.times(-1).add(player[this.layer].MAX.add(player[this.layer].points.times(-1))))
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['Snow'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD4'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD4'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD6'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD6'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD7'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD7'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD8'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD8'].upgrades = []
    },
    canReset() {return player[this.layer].points.lt(player[this.layer].MAX) && player["Snow"].points.gte(layers[this.layer].requires.times(layers[this.layer].gainMult().pow(-2)))},
    prestigeButtonText() {return "Reset All Progress Above For +" + format(new Decimal.min(getResetGain(this.layer), player[this.layer].MAX.add(player[this.layer].points.times(-1)))) + " French Hens MAX: 3<br><br>Next: " + format(getNextAt(this.layer, false)) + " Snow"},
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' French Hens Max: ' + format(player[this.layer].MAX) },
        { "color": "#0000ff", "font-size": "24px" }],
        "blank",
        "prestige-button",
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Day 3",
            description() {
                return "x5 Snow"
            },
            cost: new Decimal(1),
        },
        12: {
            title: "Day 4",
            description() {
                return "x10 Snow"
            },
            cost: new Decimal(2),
            unlocked() {return hasMilestone('DTC', 3)},
        },
        13: {
            title: "Day 5",
            description() {
                return "x20 Snow"
            },
            cost: new Decimal(3),
            unlocked() {return hasMilestone('DTC', 4)},
        },
        14: {
            title: "Day 6",
            description() {
                return "x50 Snow"
            },
            cost: new Decimal(3),
            unlocked() {return hasMilestone('DTC', 5)},
        },
        15: {
            title: "Day 7",
            description() {
                return "x100 Snow"
            },
            cost: new Decimal(3),
            unlocked() {return hasMilestone('DTC', 6)},
        },
        21: {
            title: "Day 8",
            description() {
                return "x200 Snow"
            },
            cost: new Decimal(3),
            unlocked() {return hasMilestone('DTC', 7)},
        },
    },
    automate() {
        if(player[this.layer].points.gt(player[this.layer].MAX)) player[this.layer].points = player[this.layer].MAX
    },
})

addLayer("CD4", {
    name: "Calling Birds",
    symbol: "CD4",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
		MAX: new Decimal(4),
    }},
    color: "#ff8e43",
    requires: new Decimal(10),
    resource: "Calling Birds",
    baseResource: "Snow",
    baseAmount() {return player['Snow'].points},
    type: "normal",
    exponent: 0.5,
    gainMult() {
        mult = new Decimal(1)
        
        if(hasMilestone('DTC', 4)) mult = mult.times(new Decimal(5).pow(-0.5))
        if(hasMilestone('DTC', 5)) mult = mult.times(new Decimal(50).pow(-0.5))
        if(hasMilestone('DTC', 6)) mult = mult.times(new Decimal(500).pow(-0.5))
        if(hasMilestone('DTC', 7)) mult = mult.times(new Decimal(5e4).pow(-0.5))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return hasMilestone('DTC', 3)},
    branches: ["DTC"],
    passiveGeneration() {
        let Gen = new Decimal(0)

        if(hasUpgrade("CD5", 11)) Gen = new Decimal(1).times(player[this.layer].MAX.pow(-1))
        if(hasUpgrade("CD5", 13)) Gen = new Decimal(2).times(player[this.layer].MAX.pow(-1))

        if(player[this.layer].points.gte(player[this.layer].MAX.add(-1))) Gen = Gen.times(player[this.layer].points.times(-1).add(player[this.layer].MAX))

        return Gen
    },
    resetsNothing: true,
    autoUpgrade() {return hasUpgrade("CD5", 12)},
    onPrestige(gain) {
        if(gain.gt(player[this.layer].MAX.add(player[this.layer].points.times(-1)))) player[this.layer].points = player[this.layer].points.add(gain.times(-1).add(player[this.layer].MAX.add(player[this.layer].points.times(-1))))
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['Snow'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD6'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD6'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD7'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD7'].upgrades = []
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD8'].points = new Decimal(0)
        if(player[this.layer].points.add(1).lte(player[this.layer].MAX) && hasUpgrade("CD5", 14)) player['CD8'].upgrades = []
    },
    canReset() {return player[this.layer].points.lt(player[this.layer].MAX) && player["Snow"].points.gte(layers[this.layer].requires.times(layers[this.layer].gainMult().pow(-2)))},
    prestigeButtonText() {return "Reset All Progress Above For +" + format(new Decimal.min(getResetGain(this.layer), player[this.layer].MAX.add(player[this.layer].points.times(-1)))) + " Calling Birds MAX: 4<br><br>Next: " + format(getNextAt(this.layer, false)) + " Snow"},
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Calling Birds Max: ' + format(player[this.layer].MAX) },
        { "color": "#ffff00", "font-size": "24px" }],
        "blank",
        "prestige-button",
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Day 4",
            description() {
                return "x5 Snow"
            },
            cost: new Decimal(1),
        },
        12: {
            title: "Day 5",
            description() {
                return "x10 Snow"
            },
            cost: new Decimal(2),
            unlocked() {return hasMilestone('DTC', 4)},
        },
        13: {
            title: "Day 6",
            description() {
                return "x20 Snow"
            },
            cost: new Decimal(3),
            unlocked() {return hasMilestone('DTC', 5)},
        },
        14: {
            title: "Day 7",
            description() {
                return "x50 Snow"
            },
            cost: new Decimal(4),
            unlocked() {return hasMilestone('DTC', 6)},
        },
        15: {
            title: "Day 8",
            description() {
                return "x100 Snow"
            },
            cost: new Decimal(4),
            unlocked() {return hasMilestone('DTC', 7)},
        },
    },
    automate() {
        if(player[this.layer].points.gt(player[this.layer].MAX)) player[this.layer].points = player[this.layer].MAX
    },
})

addLayer("CD5", {
    name: "Golden Rings",
    symbol: "CD5",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
		MAX: new Decimal(5),
    }},
    color: "#e7d000",
    requires: new Decimal(10),
    resource: "Golden Rings",
    baseResource: "Snow",
    baseAmount() {return player['Snow'].points},
    type: "normal",
    exponent: 0.5,
    gainMult() {
        mult = new Decimal(1)
        
        if(hasMilestone('DTC', 5)) mult = mult.times(new Decimal(5).pow(-0.5))
        if(hasMilestone('DTC', 6)) mult = mult.times(new Decimal(50).pow(-0.5))
        if(hasMilestone('DTC', 7)) mult = mult.times(new Decimal(500).pow(-0.5))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return hasMilestone('DTC', 4)},
    branches: ["DTC"],
    passiveGeneration() {
        let Gen = new Decimal(0)

        if(hasUpgrade("CD5", 13)) Gen = new Decimal(2).times(player[this.layer].MAX.pow(-1))

        if(player[this.layer].points.gte(player[this.layer].MAX.add(-1))) Gen = Gen.times(player[this.layer].points.times(-1).add(player[this.layer].MAX))

        return Gen
    },
    resetsNothing: true,
    onPrestige(gain) {
        if(gain.gt(player[this.layer].MAX.add(player[this.layer].points.times(-1)))) player[this.layer].points = player[this.layer].points.add(gain.times(-1).add(player[this.layer].MAX.add(player[this.layer].points.times(-1))))
        player['Snow'].points = new Decimal(0)
        player['CD6'].points = new Decimal(0)
        player['CD6'].upgrades = []
        player['CD7'].points = new Decimal(0)
        player['CD7'].upgrades = []
        player['CD8'].points = new Decimal(0)
        player['CD8'].upgrades = []
    },
    canReset() {return player[this.layer].points.lt(player[this.layer].MAX) && player["Snow"].points.gte(layers[this.layer].requires.times(layers[this.layer].gainMult().pow(-2)))},
    prestigeButtonText() {return "Reset All Progress Above For +" + format(new Decimal.min(getResetGain(this.layer), player[this.layer].MAX.add(player[this.layer].points.times(-1)))) + " Golden Rings MAX: 5<br><br>Next: " + format(getNextAt(this.layer, false)) + " Snow"},
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Golden Rings Max: ' + format(player[this.layer].MAX) },
        { "color": "#e7d000", "font-size": "24px" }],
        ["display-text",
        function() { return 'All Upgrades Are Kept On All Resets Except DTC' },
        { "color": "#e7d000", "font-size": "24px" }],
        "blank",
        "prestige-button",
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Day 5",
            description() {
                return "Autogain 100%/[Max] for all Layers Below Except DTC and x5 Snow"
            },
            cost: new Decimal(1),
        },
        12: {
            title: "Day 6",
            description() {
                return "AutoBuy all Upgrades on all Layers Below and x10 Snow"
            },
            cost: new Decimal(2),
            unlocked() {return hasMilestone('DTC', 5)},
        },
        13: {
            title: "Day 7",
            description() {
                return "Autogain is 200%/[Max], And Aplies to This Layer, and x20 Snow"
            },
            cost: new Decimal(3),
            unlocked() {return hasMilestone('DTC', 6)},
        },
        14: {
            title: "Day 8",
            description() {
                return "if you Reset for < 1 it resets nothing for all Layers Below and x50 Snow"
            },
            cost: new Decimal(4),
            unlocked() {return hasMilestone('DTC', 7)},
        },
    },
    automate() {
        if(player[this.layer].points.gt(player[this.layer].MAX)) player[this.layer].points = player[this.layer].MAX
    },
})

addLayer("CD6", {
    name: "Geese a-laying",
    symbol: "CD6",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
		MAX: new Decimal(6),
    }},
    color: "#e0e0e0",
    requires: new Decimal(10),
    resource: "Geese a-laying",
    baseResource: "Snow",
    baseAmount() {return player['Snow'].points},
    type: "normal",
    exponent: 0.5,
    gainMult() {
        mult = new Decimal(1)
        
        if(hasMilestone('DTC', 6)) mult = mult.times(new Decimal(5).pow(-0.5))
        if(hasMilestone('DTC', 7)) mult = mult.times(new Decimal(50).pow(-0.5))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return hasMilestone('DTC', 5)},
    branches: ["DTC"],
    resetsNothing: true,
    onPrestige(gain) {
        if(gain.gt(player[this.layer].MAX.add(player[this.layer].points.times(-1)))) player[this.layer].points = player[this.layer].points.add(gain.times(-1).add(player[this.layer].MAX.add(player[this.layer].points.times(-1))))
        player['Snow'].points = new Decimal(0)
        player['CD7'].points = new Decimal(0)
        player['CD7'].upgrades = []
        player['CD8'].points = new Decimal(0)
        player['CD8'].upgrades = []
    },
    canReset() {return player[this.layer].points.lt(player[this.layer].MAX) && player["Snow"].points.gte(layers[this.layer].requires.times(layers[this.layer].gainMult().pow(-2)))},
    prestigeButtonText() {return "Reset All Progress Above For +" + format(new Decimal.min(getResetGain(this.layer), player[this.layer].MAX.add(player[this.layer].points.times(-1)))) + " Geese a-laying MAX: 6<br><br>Next: " + format(getNextAt(this.layer, false)) + " Snow"},
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Geese a-laying Max: ' + format(player[this.layer].MAX) },
        { "color": "#e0e0e0", "font-size": "24px" }],
        "blank",
        "prestige-button",
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Day 6",
            description() {
                return "x5 Snow"
            },
            cost: new Decimal(1),
        },
        12: {
            title: "Day 7",
            description() {
                return "x10 Snow"
            },
            cost: new Decimal(2),
            unlocked() {return hasMilestone('DTC', 6)},
        },
        13: {
            title: "Day 8",
            description() {
                return "x20 Snow"
            },
            cost: new Decimal(3),
            unlocked() {return hasMilestone('DTC', 7)},
        },
    },
    automate() {
        if(player[this.layer].points.gt(player[this.layer].MAX)) player[this.layer].points = player[this.layer].MAX
    },
})

addLayer("CD7", {
    name: "Swans a-swimming",
    symbol: "CD7",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
		MAX: new Decimal(7),
    }},
    color: "#e0e0e0",
    requires: new Decimal(10),
    resource: "Swans a-swimming",
    baseResource: "Snow",
    baseAmount() {return player['Snow'].points},
    type: "normal",
    exponent: 0.5,
    gainMult() {
        mult = new Decimal(1)
        
        if(hasMilestone('DTC', 7)) mult = mult.times(new Decimal(5).pow(-0.5))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return hasMilestone('DTC', 6)},
    branches: ["DTC"],
    resetsNothing: true,
    onPrestige(gain) {
        if(gain.gt(player[this.layer].MAX.add(player[this.layer].points.times(-1)))) player[this.layer].points = player[this.layer].points.add(gain.times(-1).add(player[this.layer].MAX.add(player[this.layer].points.times(-1))))
        player['Snow'].points = new Decimal(0)
        player['CD8'].points = new Decimal(0)
        player['CD8'].upgrades = []
    },
    canReset() {return player[this.layer].points.lt(player[this.layer].MAX) && player["Snow"].points.gte(layers[this.layer].requires.times(layers[this.layer].gainMult().pow(-2)))},
    prestigeButtonText() {return "Reset All Progress Above For +" + format(new Decimal.min(getResetGain(this.layer), player[this.layer].MAX.add(player[this.layer].points.times(-1)))) + " Swans a-swimming MAX: 7<br><br>Next: " + format(getNextAt(this.layer, false)) + " Snow"},
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Swans a-swimming Max: ' + format(player[this.layer].MAX) },
        { "color": "#e0e0e0", "font-size": "24px" }],
        "blank",
        "prestige-button",
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Day 7",
            description() {
                return "x5.5 Snow"
            },
            cost: new Decimal(1),
        },
        12: {
            title: "Day 8",
            description() {
                return "x11 Snow"
            },
            cost: new Decimal(2),
            unlocked() {return hasMilestone('DTC', 7)},
        },
    },
    automate() {
        if(player[this.layer].points.gt(player[this.layer].MAX)) player[this.layer].points = player[this.layer].MAX
    },
})

addLayer("CD8", {
    name: "Ladies Dancing",
    symbol: "CD8",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
		MAX: new Decimal(8),
    }},
    color: "#ff8af5",
    requires: new Decimal(10),
    resource: "Ladies Dancing",
    baseResource: "Snow",
    baseAmount() {return player['Snow'].points},
    type: "normal",
    exponent: 0.5,
    gainMult() {
        mult = new Decimal(1)
        
        //if(hasMilestone('DTC', 8)) mult = mult.times(new Decimal(5).pow(-0.5))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return hasMilestone('DTC', 7)},
    branches: ["DTC"],
    resetsNothing: true,
    onPrestige(gain) {
        if(gain.gt(player[this.layer].MAX.add(player[this.layer].points.times(-1)))) player[this.layer].points = player[this.layer].points.add(gain.times(-1).add(player[this.layer].MAX.add(player[this.layer].points.times(-1))))
        player['Snow'].points = new Decimal(0)
    },
    canReset() {return player[this.layer].points.lt(player[this.layer].MAX) && player["Snow"].points.gte(layers[this.layer].requires.times(layers[this.layer].gainMult().pow(-2)))},
    prestigeButtonText() {return "Reset All Progress Above For +" + format(new Decimal.min(getResetGain(this.layer), player[this.layer].MAX.add(player[this.layer].points.times(-1)))) + " Ladies Dancing MAX: 8<br><br>Next: " + format(getNextAt(this.layer, false)) + " Snow"},
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Ladies Dancing Max: ' + format(player[this.layer].MAX) },
        { "color": "#ff8af5", "font-size": "24px" }],
        "blank",
        "prestige-button",
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Day 8",
            description() {
                return "x5 Snow"
            },
            cost: new Decimal(1),
        },
    },
    automate() {
        if(player[this.layer].points.gt(player[this.layer].MAX)) player[this.layer].points = player[this.layer].MAX
    },
})