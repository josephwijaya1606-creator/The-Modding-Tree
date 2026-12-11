addLayer("Christmasv2", {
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
    tooltip() {return "Christmas 2026 v2"},
    row: "ghost",
    layerShown() {return true},
    tabFormat: [
        ["display-text",
        function() { if(player["SnowNew"].start) return 'You have <h3>' + format(player["SnowNew"].points) + '</h3> Snow' },
        { "color": "#ffffff", "font-size": "24px" }],
        ["display-text",
        function() { if(player["SnowNew"].start) return '(' + format(getResetGain("SnowNew").times(1/100)) + '/sec)' },
        { "color": "#ffffff", "font-size": "16px" }],
        ["tree", {0: {0: "SnowNew"}}],
        ["tree", {0: {0: "CD1New"}}],
        ["display-text",
        function() { return 'Day 1 ENDGAME: 5,000 Snow' },
        { "color": "#ededed", "font-size": "24px" }],
    ],
    previousTab: "tree-tab",
    leftTab: true,
})

addLayer("SnowNew", {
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

        if(hasUpgrade("CD1New", 11)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 21)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 22)) mult = mult.times(1.5)
        if(hasUpgrade("CD1New", 31)) mult = mult.times(1.61)
        if(hasUpgrade("CD1New", 32)) mult = mult.times(2.79)
        if(hasUpgrade("CD1New", 33)) mult = mult.times(3.14)
        if(hasUpgrade("CD1New", 51)) mult = mult.times(upgradeEffect('CD1New', 51))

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
    layerShown() {return !player[this.layer].start},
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

addLayer("CD1New", {
    name: "A partridges in a pear tree",
    symbol: "CD1",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#9dff00",
    requires: new Decimal(10),
    resource: "partridges in a pear tree",
    baseResource: "Snow",
    baseAmount() {return player['SnowNew'].points},
    type: "normal",
    exponent: 0.5,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)
        
        if(hasUpgrade("CD1New", 41)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 42)) mult = mult.times(3.14)
        if(hasUpgrade("CD1New", 43)) mult = mult.times(2.79)
        if(hasUpgrade("CD1New", 44)) mult = mult.times(1.61)
        if(hasUpgrade("CD1New", 61)) mult = mult.times(upgradeEffect('CD1New', 61))

        // Exp
        let Exp = new Decimal(1)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return true},
    branches: ["SnowNew"],
    passiveGeneration() {
        let Gen = new Decimal(0)

        return Gen
    },
    resetsNothing: true,
    onPrestige(gain) {
        let masterKeep = [""]

        let snowKeep = {start: "start"}

        for (thing in masterKeep) {
			snowKeep[masterKeep[thing]] = masterKeep[thing]
	    }
        

        layerDataReset('SnowNew', snowKeep)
    },
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' '+ layers[this.layer].resource },
        { "color": "#9dff00", "font-size": "24px" }],
        ["display-text",
        function() { return 'Notice this is the New event And May be Rushed or Have Timewalls.' },
        { "color": "#ededed", "font-size": "24px" }],
        "blank",
        "prestige-button",
        "blank",
        "blank",
        ["display-text",
        function() { return 'Every Upgrade Requires the one Before.' },
        { "color": "#ededed", "font-size": "16px" }],
        ["upgrade-tree", {1: {1: 11}, 2: {1: 21, 2: 22}, 3: {1: 31, 2: 32, 3: 33}, 4: {1: 41, 2: 42, 3: 43, 4: 44}, 5: {1: 51}, 6: {1: 61}}],
    ],
    upgrades: {
        11: {
            title: "Simple Boost I #1",
            description() {
                return "x2 Snow Gain"
            },
            cost: new Decimal(1),
            branches: [21],
        },
        21: {
            title: "Simple Boost II #2",
            description() {
                if(hasUpgrade(this.layer, 11)) return "x2 Snow Gain again"
                return "Locked"
            },
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [22],
        },
        22: {
            title: "Simple Boost III #3",
            description() {
                if(hasUpgrade(this.layer, 21)) return "x1.5 Snow Gain"
                return "Locked"
            },
            cost: new Decimal(2),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [31],
        },
        31: {
            title() {
                if(hasUpgrade(this.layer, 11)) return "Rational Boost I #4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 22)) return "x1.61 Snow Gain"
                return "Locked"
            },
            cost: new Decimal(2),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [32],
        },
        32: {
            title() {
                if(hasUpgrade(this.layer, 21)) return "Rational Boost II #5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 31)) return "x2.79 Snow Gain"
                return "Locked"
            },
            cost: new Decimal(5),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [33],
        },
        33: {
            title() {
                if(hasUpgrade(this.layer, 22)) return "Rational Boost III #6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 32)) return "x3.14 Snow Gain"
                return "Locked"
            },
            cost: new Decimal(10),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [41],
        },
        41: {
            title() {
                if(hasUpgrade(this.layer, 31)) return "Layer Boost I #7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 33)) return "x2 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(25),
            canAfford() {return player[this.layer].points.gte(this.cost) && (this.description() != "Locked")},
            branches: [42],
        },
        42: {
            title() {
                if(hasUpgrade(this.layer, 32)) return "Layer Boost II #8"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 41)) return "x3.14 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(50),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [43],
        },
        43: {
            title() {
                if(hasUpgrade(this.layer, 33)) return "Layer Boost III #9"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 42)) return "x2.79 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(175),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [44],
        },
        44: {
            title() {
                if(hasUpgrade(this.layer, 41)) return "Layer Boost IV #10"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 43)) return "x1.61 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(350),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [51],
        },
        51: {
            title() {
                if(hasUpgrade(this.layer, 42)) return "Non-Static Boost I #11"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 44)) return "CD1 Boosts Snow Gain"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(2)

                let effect = player[this.layer].points.add(1).log(LogA).add(1)

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 44)) return "x" + format(this.effect()) + " Snow Gain"
                return ""
            },
            cost: new Decimal(500),
            canAfford() {return player[this.layer].points.gte(this.cost) && (this.description() != "Locked")},
            branches: [61],
        },
        61: {
            title() {
                if(hasUpgrade(this.layer, 43)) return "Non-Static Boost II #12"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 51)) return "Snow Boosts CD1 Gain"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(10)

                let effect = player["SnowNew"].points.add(1).log(LogA).add(1)

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 44)) return "x" + format(this.effect()) + " Snow Gain"
                return ""
            },
            cost: new Decimal(1e3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
        },
    },
})