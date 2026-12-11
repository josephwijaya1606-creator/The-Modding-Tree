addLayer("MiniGame3", {
    name: "MiniGame",
    symbol: "M3",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#b4b4b4",
    requires: new Decimal(1e1000),
    resource: "Useless Layers",
    baseResource: "Skill",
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
    tooltip() {return "MiniGame 3"},
    row: "ghost",
    layerShown() {return true},
    tabFormat: {
        "Points": {
            embedLayer: "SubPoints",
            buttonStyle: {
                "color": "#00acac",
                "border": "2px solid #00acac",
            },
        },
        "Prestige": {
            embedLayer: "SubPrestige",
            buttonStyle: {
                "color": "#0000a7",
                "border": "2px solid #0000a7",
            },
        },
        "Super Prestige": {
            embedLayer: "SuperPrestige",
            buttonStyle: {
                "color": "#5a00cf",
                "border": "2px solid #5a00cf",
            },
            unlocked() {return hasUpgrade('SubPrestige', 23) || player['SuperPrestige'].reseted},
        },
        "Mega Prestige": {
            embedLayer: "MegaPrestige",
            buttonStyle: {
                "color": "#9e00e7",
                "border": "2px solid #9e00e7",
            },
            unlocked() {return hasUpgrade('SuperPrestige', 23) || player['MegaPrestige'].reseted},
        },
        "Ultra Prestige": {
            embedLayer: "UltraPrestige",
            buttonStyle: {
                "color": "#e100ff",
                "border": "2px solid #e100ff",
            },
            unlocked() {return hasUpgrade('MegaPrestige', 23) || player['UltraPrestige'].reseted},
        },
        "Ultra Super Prestige": {
            embedLayer: "USPrestige",
            buttonStyle: {
                "color": "#ff00c8",
                "border": "2px solid #ff00c8",
            },
            unlocked() {return hasUpgrade('UltraPrestige', 23) || player['USPrestige'].reseted},
        },
        "Ultra Mega Prestige": {
            embedLayer: "UMPrestige",
            buttonStyle: {
                "color": "#dd005c",
                "border": "2px solid #dd005c",
            },
            unlocked() {return hasUpgrade('USPrestige', 23) || player['UMPrestige'].reseted},
        },
        "Super Ultra Prestige": {
            embedLayer: "SUPrestige",
            buttonStyle: {
                "color": "#ca002c",
                "border": "2px solid #ca002c",
            },
            unlocked() {return hasUpgrade('UMPrestige', 23) || player['SUPrestige'].reseted},
        },
        "Super Ultra Super Prestige": {
            embedLayer: "SUSPrestige",
            buttonStyle: {
                "color": "#a30000",
                "border": "2px solid #a30000",
            },
            unlocked() {return hasUpgrade('SUPrestige', 23) || player['SUSPrestige'].reseted},
        },
        "Super Ultra Mega Prestige": {
            embedLayer: "SUMPrestige",
            buttonStyle: {
                "color": "#8d3400",
                "border": "2px solid #8d3400",
            },
            unlocked() {return hasUpgrade('SUSPrestige', 23) || player['SUMPrestige'].reseted},
        },
        "Mega Ultra Prestige": {
            embedLayer: "MUPrestige",
            buttonStyle: {
                "color": "#af7800",
                "border": "2px solid #af7800",
            },
            unlocked() {return hasUpgrade('SUMPrestige', 23) || player['MUPrestige'].reseted},
        },
    },
})

addLayer("SubPoints", {
    name: "Points",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#00acac",
    requires: new Decimal(0),
    resource: "Points",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0,
    gainMult() {
        mult = new Decimal(1)

        //Multi
        if(hasUpgrade('SubPrestige', 11)) mult = mult.times(2)
        if(hasUpgrade('SubPrestige', 12)) mult = mult.times(upgradeEffect('SubPrestige', 12))
        if(hasUpgrade('SubPrestige', 21)) mult = mult.times(3)
        if(hasUpgrade('SubPrestige', 23)) mult = mult.times(upgradeEffect('SubPrestige', 23))
            
        if(hasUpgrade('SuperPrestige', 11)) mult = mult.times(5)

        if(hasUpgrade('MegaPrestige', 11)) mult = mult.times(10)

        if(hasUpgrade('UltraPrestige', 11)) mult = mult.times(20)

        if(hasUpgrade('USPrestige', 11)) mult = mult.times(50)
            
        if(hasUpgrade('UMPrestige', 11)) mult = mult.times(100)
            
        if(hasUpgrade('SUPrestige', 11)) mult = mult.times(200)
            
        if(hasUpgrade('SUSPrestige', 11)) mult = mult.times(500)
            
        if(hasUpgrade('SUMPrestige', 11)) mult = mult.times(1e3)

        //Exp
        let Exp = new Decimal(1)
        mult = mult.pow(Exp)
        
        if(player['MiniSettings'].Mini3) return new Decimal(0)
        return mult.times(100)
    },
    gainExp: new Decimal(1),
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Average Incremental Game Be like" },
        },
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Points' },
        { "color": "#00acac", "font-size": "24px"}],
        ["display-text",
        function() { return 'You gain +' + format(getResetGain(this.layer).times(0.01)) + ' Points/s' },
        { "color": "#00acac", "font-size": "16px"}],
    ],
    passiveGeneration() {
        let Gen = new Decimal(0.01)
        return Gen
    },
})

addLayer("SubPrestige", {
    name: "Prestige",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#0000a7",
    requires: new Decimal(10),
    resource: "Prestige",
    baseResource: "Points",
    baseAmount() {return player['SubPoints'].points},
    type: "normal",
    exponent: new Decimal(0.8).times(new Decimal(32).pow(0)),
    gainMult() {
        mult = new Decimal(1)

        if(hasUpgrade(this.layer, 13)) mult = mult.times(upgradeEffect(this.layer, 13))
        if(hasUpgrade(this.layer, 21)) mult = mult.times(2)
        if(hasUpgrade(this.layer, 22)) mult = mult.times(upgradeEffect(this.layer, 22))
            
        if(hasUpgrade('SuperPrestige', 11)) mult = mult.times(2)
        if(hasUpgrade('SuperPrestige', 12)) mult = mult.times(upgradeEffect('SuperPrestige', 12))
        if(hasUpgrade('SuperPrestige', 21)) mult = mult.times(3)
        if(hasUpgrade('SuperPrestige', 23)) mult = mult.times(upgradeEffect('SuperPrestige', 23))

        if(hasUpgrade('MegaPrestige', 11)) mult = mult.times(5)

        if(hasUpgrade('UltraPrestige', 11)) mult = mult.times(10)

        if(hasUpgrade('USPrestige', 11)) mult = mult.times(20)
            
        if(hasUpgrade('UMPrestige', 11)) mult = mult.times(50)
            
        if(hasUpgrade('SUPrestige', 11)) mult = mult.times(100)
            
        if(hasUpgrade('SUSPrestige', 11)) mult = mult.times(200)
            
        if(hasUpgrade('SUMPrestige', 11)) mult = mult.times(500)
        
        if(player['MiniSettings'].Mini3) return new Decimal(0)
        return mult
    },
    gainExp() {
        Exp = new Decimal(1)

        return Exp
    },
    passiveGeneration() {
        let auto = new Decimal(0)

        if(hasUpgrade('SuperPrestige', 21)) auto = auto.add(0.1)

        if(hasUpgrade('UltraPrestige', 11)) auto = auto.add(0.1)
        if(hasUpgrade('UMPrestige', 11)) auto = auto.add(0.1)
        if(hasUpgrade('SUSPrestige', 11)) auto = auto.add(0.1)
        if(hasUpgrade('MUPrestige', 11)) auto = auto.add(0.1)

        return auto
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Prestige Time" },
        },
    },
    resetsNothing: true,
    onPrestige(gain) {
        player['SubPoints'].points = new Decimal(0)
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player['SubPoints'].points) + ' Points' },
        { "color": "#00acac", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Prestige Points (PP)' },
        { "color": "#0000a7", "font-size": "24px"}],
        "blank",
        ["prestige-button", "normal"],
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Prestige 11",
            description: "x2 Points",
            cost: new Decimal(1),
        },
        12: {
            title: "Prestige 12",
            description: "PP Boost Points",
            effect() {
                return player[this.layer].points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(1),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "Prestige 13",
            description: "Points Boost PP",
            effect() {
                return player['SubPoints'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        21: {
            title: "Prestige 21",
            description: "x3 Points and x2 PP",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        22: {
            title: "Prestige 22",
            description: "PP Boost Itself",
            effect() {
                return player[this.layer].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(25),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "Prestige 23",
            description: "Points Boost Itself and unlock Super Prestige",
            effect() {
                return player['SubPoints'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
    },
    autoUpgrade() {
        let auto = false

        if(hasUpgrade('SuperPrestige', 21)) auto = true

        if(hasUpgrade('UltraPrestige', 11)) auto = true
        if(hasUpgrade('UMPrestige', 11)) auto = true
        if(hasUpgrade('SUSPrestige', 11)) auto = true
        if(hasUpgrade('MUPrestige', 11)) auto = true

        return auto
    }
})

addLayer("SuperPrestige", {
    name: "Super Prestige",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        reseted: false,
    }},
    color: "#5a00cf",
    requires: new Decimal(100),
    resource: "Super Prestige",
    baseResource: "Prestige",
    baseAmount() {return player['SubPrestige'].points},
    type: "normal",
    exponent: new Decimal(0.8).times(new Decimal(32).pow(-1)),
    gainMult() {
        mult = new Decimal(1)

        if(hasUpgrade(this.layer, 13)) mult = mult.times(upgradeEffect(this.layer, 13))
        if(hasUpgrade(this.layer, 21)) mult = mult.times(2)
        if(hasUpgrade(this.layer, 22)) mult = mult.times(upgradeEffect(this.layer, 22))
            
        if(hasUpgrade('MegaPrestige', 11)) mult = mult.times(2)
        if(hasUpgrade('MegaPrestige', 12)) mult = mult.times(upgradeEffect('MegaPrestige', 12))
        if(hasUpgrade('MegaPrestige', 21)) mult = mult.times(3)
        if(hasUpgrade('MegaPrestige', 23)) mult = mult.times(upgradeEffect('MegaPrestige', 23))

        if(hasUpgrade('UltraPrestige', 11)) mult = mult.times(5)

        if(hasUpgrade('USPrestige', 11)) mult = mult.times(10)
            
        if(hasUpgrade('UMPrestige', 11)) mult = mult.times(20)
            
        if(hasUpgrade('SUPrestige', 11)) mult = mult.times(50)
            
        if(hasUpgrade('SUSPrestige', 11)) mult = mult.times(100)
            
        if(hasUpgrade('SUMPrestige', 11)) mult = mult.times(200)
        
        if(player['MiniSettings'].Mini3) return new Decimal(0)
        return mult
    },
    gainExp() {
        Exp = new Decimal(1)

        return Exp
    },
    passiveGeneration() {
        let auto = new Decimal(0)

        if(hasUpgrade('MegaPrestige', 21)) auto = auto.add(0.1)

        if(hasUpgrade('USPrestige', 11)) auto = auto.add(0.1)
        if(hasUpgrade('SUPrestige', 11)) auto = auto.add(0.1)
        if(hasUpgrade('SUMPrestige', 11)) auto = auto.add(0.1)

        return auto
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Super Prestige Time" },
        },
    },
    resetsNothing: true,
    onPrestige(gain) {
        player['SubPoints'].points = new Decimal(0)
        player['SubPrestige'].points = new Decimal(0)
        player['SubPrestige'].upgrades = []

        player[this.layer].reseted = true
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player['SubPoints'].points) + ' Points' },
        { "color": "#00acac", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SubPrestige'].points) + ' Prestige Points (PP)' },
        { "color": "#0000a7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Super Prestige Points (SPP)' },
        { "color": "#5a00cf", "font-size": "24px"}],
        "blank",
        ["prestige-button", "normal"],
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Super Prestige 11",
            description: "x5 Points and x2 PP",
            cost: new Decimal(1),
        },
        12: {
            title: "Super Prestige 12",
            description: "SPP Boost PP",
            effect() {
                return player[this.layer].points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(1),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "Super Prestige 13",
            description: "PP Boost SPP",
            effect() {
                return player['SubPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        21: {
            title: "Super Prestige 21",
            description: "x3 PP and x2 SPP and Gain 10% of PP/s and AutoBuy all PP Upgrades",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        22: {
            title: "Super Prestige 22",
            description: "SPP Boost Itself",
            effect() {
                return player[this.layer].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(25),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "Super Prestige 23",
            description: "PP Boost Itself and unlock Mega Prestige",
            effect() {
                return player['SubPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
    },
    autoUpgrade() {
        let auto = false

        if(hasUpgrade('MegaPrestige', 21)) auto = true

        if(hasUpgrade('USPrestige', 11)) auto = true
        if(hasUpgrade('SUPrestige', 11)) auto = true
        if(hasUpgrade('SUMPrestige', 11)) auto = true

        return auto
    }
})

addLayer("MegaPrestige", {
    name: "Mega Prestige",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        reseted: false,
    }},
    color: "#9e00e7",
    requires: new Decimal(100),
    resource: "Mega Prestige",
    baseResource: "Super Prestige",
    baseAmount() {return player['SuperPrestige'].points},
    type: "normal",
    exponent: new Decimal(0.8).times(new Decimal(32).pow(-2)),
    gainMult() {
        mult = new Decimal(1)

        if(hasUpgrade(this.layer, 13)) mult = mult.times(upgradeEffect(this.layer, 13))
        if(hasUpgrade(this.layer, 21)) mult = mult.times(2)
        if(hasUpgrade(this.layer, 22)) mult = mult.times(upgradeEffect(this.layer, 22))
            
        if(hasUpgrade('UltraPrestige', 11)) mult = mult.times(2)
        if(hasUpgrade('UltraPrestige', 12)) mult = mult.times(upgradeEffect('UltraPrestige', 12))
        if(hasUpgrade('UltraPrestige', 21)) mult = mult.times(3)
        if(hasUpgrade('UltraPrestige', 23)) mult = mult.times(upgradeEffect('UltraPrestige', 23))

        if(hasUpgrade('USPrestige', 11)) mult = mult.times(5)
            
        if(hasUpgrade('UMPrestige', 11)) mult = mult.times(10)
            
        if(hasUpgrade('SUPrestige', 11)) mult = mult.times(20)
            
        if(hasUpgrade('SUSPrestige', 11)) mult = mult.times(50)
            
        if(hasUpgrade('SUMPrestige', 11)) mult = mult.times(100)
        
        if(player['MiniSettings'].Mini3) return new Decimal(0)
        return mult
    },
    gainExp() {
        Exp = new Decimal(1)

        return Exp
    },
    passiveGeneration() {
        let auto = new Decimal(0)

        if(hasUpgrade('UltraPrestige', 21)) auto = auto.add(0.1)

        if(hasUpgrade('UMPrestige', 11)) auto = auto.add(0.1)
        if(hasUpgrade('SUSPrestige', 11)) auto = auto.add(0.1)
        if(hasUpgrade('MUPrestige', 11)) auto = auto.add(0.1)

        return auto
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Mega Prestige Time" },
        },
    },
    resetsNothing: true,
    onPrestige(gain) {
        player['SubPoints'].points = new Decimal(0)
        player['SubPrestige'].points = new Decimal(0)
        player['SubPrestige'].upgrades = []
        player['SuperPrestige'].points = new Decimal(0)
        player['SuperPrestige'].upgrades = []

        player[this.layer].reseted = true
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player['SubPoints'].points) + ' Points' },
        { "color": "#00acac", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SubPrestige'].points) + ' Prestige Points (PP)' },
        { "color": "#0000a7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SuperPrestige'].points) + ' Super Prestige Points (SPP)' },
        { "color": "#5a00cf", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Mega Prestige Points (MPP)' },
        { "color": "#9e00e7", "font-size": "24px"}],
        "blank",
        ["prestige-button", "normal"],
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Mega Prestige 11",
            description: "x10 Points, x5 PP, and x2 SPP",
            cost: new Decimal(1),
        },
        12: {
            title: "Mega Prestige 12",
            description: "MPP Boost SPP",
            effect() {
                return player[this.layer].points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(1),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "Mega Prestige 13",
            description: "SPP Boost MPP",
            effect() {
                return player['SuperPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        21: {
            title: "Mega Prestige 21",
            description: "x3 SPP and x2 MPP and Gain 10% of SPP/s and AutoBuy all SPP Upgrades",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        22: {
            title: "Mega Prestige 22",
            description: "MPP Boost Itself",
            effect() {
                return player[this.layer].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(25),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "Mega Prestige 23",
            description: "SPP Boost Itself and unlock Ultra Prestige",
            effect() {
                return player['SuperPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
    },
    autoUpgrade() {
        let auto = false

        if(hasUpgrade('UltraPrestige', 21)) auto = true

        if(hasUpgrade('UMPrestige', 11)) auto = true
        if(hasUpgrade('SUSPrestige', 11)) auto = true
        if(hasUpgrade('MUPrestige', 11)) auto = true

        return auto
    }
})

addLayer("UltraPrestige", {
    name: "Ultra Prestige",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        reseted: false,
    }},
    color: "#e100ff",
    requires: new Decimal(100),
    resource: "Ultra Prestige",
    baseResource: "Mega Prestige",
    baseAmount() {return player['MegaPrestige'].points},
    type: "normal",
    exponent: new Decimal(0.8).times(new Decimal(32).pow(-3)),
    gainMult() {
        mult = new Decimal(1)

        if(hasUpgrade(this.layer, 13)) mult = mult.times(upgradeEffect(this.layer, 13))
        if(hasUpgrade(this.layer, 21)) mult = mult.times(2)
        if(hasUpgrade(this.layer, 22)) mult = mult.times(upgradeEffect(this.layer, 22))
            
        if(hasUpgrade('USPrestige', 11)) mult = mult.times(2)
        if(hasUpgrade('USPrestige', 12)) mult = mult.times(upgradeEffect('USPrestige', 12))
        if(hasUpgrade('USPrestige', 21)) mult = mult.times(3)
        if(hasUpgrade('USPrestige', 23)) mult = mult.times(upgradeEffect('USPrestige', 23))
            
        if(hasUpgrade('UMPrestige', 11)) mult = mult.times(5)
            
        if(hasUpgrade('SUPrestige', 11)) mult = mult.times(10)
            
        if(hasUpgrade('SUSPrestige', 11)) mult = mult.times(20)
            
        if(hasUpgrade('SUMPrestige', 11)) mult = mult.times(50)
        
        if(player['MiniSettings'].Mini3) return new Decimal(0)
        return mult
    },
    gainExp() {
        Exp = new Decimal(1)

        return Exp
    },
    passiveGeneration() {
        let auto = new Decimal(0)

        if(hasUpgrade('USPrestige', 21)) auto = auto.add(0.1)

        if(hasUpgrade('SUPrestige', 11)) auto = auto.add(0.1)
        if(hasUpgrade('SUMPrestige', 11)) auto = auto.add(0.1)

        return auto
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Ultra Prestige Time" },
        },
    },
    resetsNothing: true,
    onPrestige(gain) {
        player['SubPoints'].points = new Decimal(0)
        player['SubPrestige'].points = new Decimal(0)
        player['SubPrestige'].upgrades = []
        player['SuperPrestige'].points = new Decimal(0)
        player['SuperPrestige'].upgrades = []
        player['MegaPrestige'].points = new Decimal(0)
        player['MegaPrestige'].upgrades = []

        player[this.layer].reseted = true
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player['SubPoints'].points) + ' Points' },
        { "color": "#00acac", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SubPrestige'].points) + ' Prestige Points (PP)' },
        { "color": "#0000a7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SuperPrestige'].points) + ' Super Prestige Points (SPP)' },
        { "color": "#5a00cf", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['MegaPrestige'].points) + ' Mega Prestige Points (MPP)' },
        { "color": "#9e00e7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Ultra Prestige Points (UPP)' },
        { "color": "#e100ff", "font-size": "24px"}],
        "blank",
        ["prestige-button", "normal"],
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Ultra Prestige 11",
            description: "x20 Points, x10 PP, x5 SPP, x2 MPP, Gain 10% of PP/s, and AutoBuy all PP Upgrades",
            cost: new Decimal(1),
        },
        12: {
            title: "Ultra Prestige 12",
            description: "UPP Boost MPP",
            effect() {
                return player[this.layer].points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(1),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "Ultra Prestige 13",
            description: "MPP Boost UPP",
            effect() {
                return player['MegaPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        21: {
            title: "Ultra Prestige 21",
            description: "x3 MPP and x2 UPP and Gain 10% of MPP/s and AutoBuy all MPP Upgrades",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        22: {
            title: "Ultra Prestige 22",
            description: "UPP Boost Itself",
            effect() {
                return player[this.layer].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(25),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "Ultra Prestige 23",
            description: "MPP Boost Itself and unlock Ultra Super Prestige",
            effect() {
                return player['MegaPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
    },
    autoUpgrade() {
        let auto = false

        if(hasUpgrade('USPrestige', 21)) auto = true
        
        if(hasUpgrade('SUPrestige', 11)) auto = true
        if(hasUpgrade('SUMPrestige', 11)) auto = true

        return auto
    }
})

addLayer("USPrestige", {
    name: "Ultra Super Prestige",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        reseted: false,
    }},
    color: "#ff00c8",
    requires: new Decimal(100),
    resource: "Ultra Super Prestige",
    baseResource: "Ultra Prestige",
    baseAmount() {return player['UltraPrestige'].points},
    type: "normal",
    exponent: new Decimal(0.8).times(new Decimal(32).pow(-4)),
    gainMult() {
        mult = new Decimal(1)

        if(hasUpgrade(this.layer, 13)) mult = mult.times(upgradeEffect(this.layer, 13))
        if(hasUpgrade(this.layer, 21)) mult = mult.times(2)
        if(hasUpgrade(this.layer, 22)) mult = mult.times(upgradeEffect(this.layer, 22))
            
        if(hasUpgrade('UMPrestige', 11)) mult = mult.times(2)
        if(hasUpgrade('UMPrestige', 12)) mult = mult.times(upgradeEffect('UMPrestige', 12))
        if(hasUpgrade('UMPrestige', 21)) mult = mult.times(3)
        if(hasUpgrade('UMPrestige', 23)) mult = mult.times(upgradeEffect('UMPrestige', 23))
            
        if(hasUpgrade('SUPrestige', 11)) mult = mult.times(5)
            
        if(hasUpgrade('SUSPrestige', 11)) mult = mult.times(10)
            
        if(hasUpgrade('SUMPrestige', 11)) mult = mult.times(20)
        
        if(player['MiniSettings'].Mini3) return new Decimal(0)
        return mult
    },
    gainExp() {
        Exp = new Decimal(1)

        return Exp
    },
    passiveGeneration() {
        let auto = new Decimal(0)

        if(hasUpgrade('UMPrestige', 21)) auto = auto.add(0.1)

        if(hasUpgrade('SUSPrestige', 11)) auto = auto.add(0.1)
        if(hasUpgrade('MUPrestige', 11)) auto = auto.add(0.1)

        return auto
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Ultra Super Prestige Time" },
        },
    },
    resetsNothing: true,
    onPrestige(gain) {
        player['SubPoints'].points = new Decimal(0)
        player['SubPrestige'].points = new Decimal(0)
        player['SubPrestige'].upgrades = []
        player['SuperPrestige'].points = new Decimal(0)
        player['SuperPrestige'].upgrades = []
        player['MegaPrestige'].points = new Decimal(0)
        player['MegaPrestige'].upgrades = []
        player['UltraPrestige'].points = new Decimal(0)
        player['UltraPrestige'].upgrades = []

        player[this.layer].reseted = true
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player['SubPoints'].points) + ' Points' },
        { "color": "#00acac", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SubPrestige'].points) + ' Prestige Points (PP)' },
        { "color": "#0000a7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SuperPrestige'].points) + ' Super Prestige Points (SPP)' },
        { "color": "#5a00cf", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['MegaPrestige'].points) + ' Mega Prestige Points (MPP)' },
        { "color": "#9e00e7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['UltraPrestige'].points) + ' Ultra Prestige Points (UPP)' },
        { "color": "#e100ff", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Ultra Super Prestige Points (USPP)' },
        { "color": "#ff00c8", "font-size": "24px"}],
        "blank",
        ["prestige-button", "normal"],
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Ultra Super Prestige 11",
            description: "x50 Points, x20 PP, x10 SPP, x5 MPP, x2 UPP, Gain 10% of SPP/s, and AutoBuy all SPP Upgrades",
            cost: new Decimal(1),
        },
        12: {
            title: "Ultra Super Prestige 12",
            description: "USPP Boost UPP",
            effect() {
                return player[this.layer].points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(1),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "Ultra Super Prestige 13",
            description: "UPP Boost USPP",
            effect() {
                return player['UltraPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        21: {
            title: "Ultra Super Prestige 21",
            description: "x3 UPP and x2 USPP and Gain 10% of UPP/s and AutoBuy all UPP Upgrades",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        22: {
            title: "Ultra Super Prestige 22",
            description: "USPP Boost Itself",
            effect() {
                return player[this.layer].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(25),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "Ultra Super Prestige 23",
            description: "UPP Boost Itself and unlock Ultra Mega Prestige",
            effect() {
                return player['UltraPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
    },
    autoUpgrade() {
        let auto = false

        if(hasUpgrade('UMPrestige', 21)) auto = true

        if(hasUpgrade('SUSPrestige', 11)) auto = true
        if(hasUpgrade('MUPrestige', 11)) auto = true

        return auto
    }
})

addLayer("UMPrestige", {
    name: "Ultra Mega Prestige",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        reseted: false,
    }},
    color: "#dd005c",
    requires: new Decimal(100),
    resource: "Ultra Mega Prestige",
    baseResource: "Ultra Super Prestige",
    baseAmount() {return player['USPrestige'].points},
    type: "normal",
    exponent: new Decimal(0.8).times(new Decimal(32).pow(-5)),
    gainMult() {
        mult = new Decimal(1)

        if(hasUpgrade(this.layer, 13)) mult = mult.times(upgradeEffect(this.layer, 13))
        if(hasUpgrade(this.layer, 21)) mult = mult.times(2)
        if(hasUpgrade(this.layer, 22)) mult = mult.times(upgradeEffect(this.layer, 22))
            
        if(hasUpgrade('SUPrestige', 11)) mult = mult.times(2)
        if(hasUpgrade('SUPrestige', 12)) mult = mult.times(upgradeEffect('SUPrestige', 12))
        if(hasUpgrade('SUPrestige', 21)) mult = mult.times(3)
        if(hasUpgrade('SUPrestige', 23)) mult = mult.times(upgradeEffect('SUPrestige', 23))
            
        if(hasUpgrade('SUSPrestige', 11)) mult = mult.times(5)
            
        if(hasUpgrade('SUMPrestige', 11)) mult = mult.times(10)
        
        if(player['MiniSettings'].Mini3) return new Decimal(0)
        return mult
    },
    gainExp() {
        Exp = new Decimal(1)

        return Exp
    },
    passiveGeneration() {
        let auto = new Decimal(0)
        if(hasUpgrade('SUPrestige', 21)) auto = auto.add(0.1)
            
        if(hasUpgrade('SUMPrestige', 11)) auto = auto.add(0.1)

        return auto
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Ultra Mega Prestige Time" },
        },
    },
    resetsNothing: true,
    onPrestige(gain) {
        player['SubPoints'].points = new Decimal(0)
        player['SubPrestige'].points = new Decimal(0)
        player['SubPrestige'].upgrades = []
        player['SuperPrestige'].points = new Decimal(0)
        player['SuperPrestige'].upgrades = []
        player['MegaPrestige'].points = new Decimal(0)
        player['MegaPrestige'].upgrades = []
        player['UltraPrestige'].points = new Decimal(0)
        player['UltraPrestige'].upgrades = []
        player['USPrestige'].points = new Decimal(0)
        player['USPrestige'].upgrades = []

        player[this.layer].reseted = true
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player['SubPoints'].points) + ' Points' },
        { "color": "#00acac", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SubPrestige'].points) + ' Prestige Points (PP)' },
        { "color": "#0000a7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SuperPrestige'].points) + ' Super Prestige Points (SPP)' },
        { "color": "#5a00cf", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['MegaPrestige'].points) + ' Mega Prestige Points (MPP)' },
        { "color": "#9e00e7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['UltraPrestige'].points) + ' Ultra Prestige Points (UPP)' },
        { "color": "#e100ff", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['USPrestige'].points) + ' Ultra Super Prestige Points (USPP)' },
        { "color": "#ff00c8", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Ultra Mega Prestige Points (UMPP)' },
        { "color": "#dd005c", "font-size": "24px"}],
        "blank",
        ["prestige-button", "normal"],
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Ultra Mega Prestige 11",
            description: "x100 Points, x50 PP, x20 SPP, x10 MPP, x5 UPP, x2 USPP, Gain 10% of PP and MPP/s, and AutoBuy all PP and MPP Upgrades",
            cost: new Decimal(1),
        },
        12: {
            title: "Ultra Mega Prestige 12",
            description: "UMPP Boost USPP",
            effect() {
                return player[this.layer].points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(1),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "Ultra Mega Prestige 13",
            description: "USPP Boost UMPP",
            effect() {
                return player['USPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        21: {
            title: "Ultra Mega Prestige 21",
            description: "x3 USPP and x2 UMPP and Gain 10% of USPP/s and AutoBuy all USPP Upgrades",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        22: {
            title: "Ultra Mega Prestige 22",
            description: "UMPP Boost Itself",
            effect() {
                return player[this.layer].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(25),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "Ultra Mega Prestige 23",
            description: "USPP Boost Itself and unlock Super Ultra Prestige",
            effect() {
                return player['USPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
    },
    autoUpgrade() {
        let auto = false

        if(hasUpgrade('SUPrestige', 21)) auto = true
        
        if(hasUpgrade('SUMPrestige', 11)) auto = true

        return auto
    }
})

addLayer("SUPrestige", {
    name: "Super Ultra Prestige",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        reseted: false,
    }},
    color: "#ca002c",
    requires: new Decimal(100),
    resource: "Super Ultra Prestige",
    baseResource: "Ultra Mega Prestige",
    baseAmount() {return player['UMPrestige'].points},
    type: "normal",
    exponent: new Decimal(0.8).times(new Decimal(32).pow(-5)),
    gainMult() {
        mult = new Decimal(1)

        if(hasUpgrade(this.layer, 13)) mult = mult.times(upgradeEffect(this.layer, 13))
        if(hasUpgrade(this.layer, 21)) mult = mult.times(2)
        if(hasUpgrade(this.layer, 22)) mult = mult.times(upgradeEffect(this.layer, 22))
            
        if(hasUpgrade('SUSPrestige', 11)) mult = mult.times(2)
        if(hasUpgrade('SUSPrestige', 12)) mult = mult.times(upgradeEffect('SUSPrestige', 12))
        if(hasUpgrade('SUSPrestige', 21)) mult = mult.times(3)
        if(hasUpgrade('SUSPrestige', 23)) mult = mult.times(upgradeEffect('SUSPrestige', 23))
            
        if(hasUpgrade('SUMPrestige', 11)) mult = mult.times(5)
        
        if(player['MiniSettings'].Mini3) return new Decimal(0)
        return mult
    },
    gainExp() {
        Exp = new Decimal(1)

        return Exp
    },
    passiveGeneration() {
        let auto = new Decimal(0)
        
        if(hasUpgrade('SUSPrestige', 21)) auto = auto.add(0.1)
            
        if(hasUpgrade('MUPrestige', 11)) auto = auto.add(0.1)

        return auto
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Super Ultra Prestige Time" },
        },
    },
    resetsNothing: true,
    onPrestige(gain) {
        player['SubPoints'].points = new Decimal(0)
        player['SubPrestige'].points = new Decimal(0)
        player['SubPrestige'].upgrades = []
        player['SuperPrestige'].points = new Decimal(0)
        player['SuperPrestige'].upgrades = []
        player['MegaPrestige'].points = new Decimal(0)
        player['MegaPrestige'].upgrades = []
        player['UltraPrestige'].points = new Decimal(0)
        player['UltraPrestige'].upgrades = []
        player['USPrestige'].points = new Decimal(0)
        player['USPrestige'].upgrades = []
        player['UMPrestige'].points = new Decimal(0)
        player['UMPrestige'].upgrades = []

        player[this.layer].reseted = true
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player['SubPoints'].points) + ' Points' },
        { "color": "#00acac", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SubPrestige'].points) + ' Prestige Points (PP)' },
        { "color": "#0000a7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SuperPrestige'].points) + ' Super Prestige Points (SPP)' },
        { "color": "#5a00cf", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['MegaPrestige'].points) + ' Mega Prestige Points (MPP)' },
        { "color": "#9e00e7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['UltraPrestige'].points) + ' Ultra Prestige Points (UPP)' },
        { "color": "#e100ff", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['USPrestige'].points) + ' Ultra Super Prestige Points (USPP)' },
        { "color": "#ff00c8", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['UMPrestige'].points) + ' Ultra Mega Prestige Points (UMPP)' },
        { "color": "#dd005c", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Super Ultra Prestige Points (SUPP)' },
        { "color": "#ca002c", "font-size": "24px"}],
        "blank",
        ["prestige-button", "normal"],
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Super Ultra Prestige 11",
            description: "x200 Points, x100 PP, x50 SPP, x20 MPP, x10 UPP, x5 USPP, x2 UMPP, Gain 10% of SPP and UPP/s, and AutoBuy all SPP and UPP Upgrades",
            cost: new Decimal(1),
        },
        12: {
            title: "Super Ultra Prestige 12",
            description: "SUPP Boost UMPP",
            effect() {
                return player[this.layer].points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(1),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "Super Ultra Prestige 13",
            description: "UMPP Boost SUPP",
            effect() {
                return player['UMPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        21: {
            title: "Super Ultra Prestige 21",
            description: "x3 USPP and x2 UMPP and Gain 10% of UMPP/s and AutoBuy all UMPP Upgrades",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        22: {
            title: "Super Ultra Prestige 22",
            description: "SUSPP Boost Itself",
            effect() {
                return player[this.layer].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(25),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "Super Ultra Prestige 23",
            description: "UMPP Boost Itself and unlock Super Ultra Super Prestige",
            effect() {
                return player['UMPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
    },
    autoUpgrade() {
        let auto = false

        if(hasUpgrade('SUSPrestige', 21)) auto = true
        
        if(hasUpgrade('MUPrestige', 11)) auto = true
        
        return auto
    }
})

addLayer("SUSPrestige", {
    name: "Super Ultra Super Prestige",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        reseted: false,
    }},
    color: "#a30000",
    requires: new Decimal(100),
    resource: "Super Ultra Super Prestige",
    baseResource: "Super Ultra Prestige",
    baseAmount() {return player['SUPrestige'].points},
    type: "normal",
    exponent: new Decimal(0.8).times(new Decimal(32).pow(-6)),
    gainMult() {
        mult = new Decimal(1)

        if(hasUpgrade(this.layer, 13)) mult = mult.times(upgradeEffect(this.layer, 13))
        if(hasUpgrade(this.layer, 21)) mult = mult.times(2)
        if(hasUpgrade(this.layer, 22)) mult = mult.times(upgradeEffect(this.layer, 22))
            
        if(hasUpgrade('SUMPrestige', 11)) mult = mult.times(2)
        if(hasUpgrade('SUMPrestige', 12)) mult = mult.times(upgradeEffect('SUMPrestige', 12))
        if(hasUpgrade('SUMPrestige', 21)) mult = mult.times(3)
        if(hasUpgrade('SUMPrestige', 23)) mult = mult.times(upgradeEffect('SUMPrestige', 23))
        
        if(player['MiniSettings'].Mini3) return new Decimal(0)
        return mult
    },
    gainExp() {
        Exp = new Decimal(1)

        return Exp
    },
    passiveGeneration() {
        let auto = new Decimal(0)
        
        if(hasUpgrade('SUMPrestige', 21)) auto = auto.add(0.1)

        return auto
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Super Ultra Super Prestige Time" },
        },
    },
    resetsNothing: true,
    onPrestige(gain) {
        player['SubPoints'].points = new Decimal(0)
        player['SubPrestige'].points = new Decimal(0)
        player['SubPrestige'].upgrades = []
        player['SuperPrestige'].points = new Decimal(0)
        player['SuperPrestige'].upgrades = []
        player['MegaPrestige'].points = new Decimal(0)
        player['MegaPrestige'].upgrades = []
        player['UltraPrestige'].points = new Decimal(0)
        player['UltraPrestige'].upgrades = []
        player['USPrestige'].points = new Decimal(0)
        player['USPrestige'].upgrades = []
        player['UMPrestige'].points = new Decimal(0)
        player['UMPrestige'].upgrades = []
        player['SUPrestige'].points = new Decimal(0)
        player['SUPrestige'].upgrades = []

        player[this.layer].reseted = true
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player['SubPoints'].points) + ' Points' },
        { "color": "#00acac", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SubPrestige'].points) + ' Prestige Points (PP)' },
        { "color": "#0000a7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SuperPrestige'].points) + ' Super Prestige Points (SPP)' },
        { "color": "#5a00cf", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['MegaPrestige'].points) + ' Mega Prestige Points (MPP)' },
        { "color": "#9e00e7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['UltraPrestige'].points) + ' Ultra Prestige Points (UPP)' },
        { "color": "#e100ff", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['USPrestige'].points) + ' Ultra Super Prestige Points (USPP)' },
        { "color": "#ff00c8", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['UMPrestige'].points) + ' Ultra Mega Prestige Points (UMPP)' },
        { "color": "#dd005c", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SUPrestige'].points) + ' Super Ultra Prestige Points (SUPP)' },
        { "color": "#ca002c", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Super Ultra Super Prestige Points (SUSPP)' },
        { "color": "#a30000", "font-size": "24px"}],
        "blank",
        ["prestige-button", "normal"],
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Super Ultra Super Prestige 11",
            description: "x500 Points, x200 PP, x100 SPP, x50 MPP, x20 UPP, x10 USPP, x5 UMPP, x2 SUPP, Gain 10% of PP, MPP, and USPP/s, and AutoBuy all PP, MPP, and USPP Upgrades",
            cost: new Decimal(1),
        },
        12: {
            title: "Super Ultra Super Prestige 12",
            description: "SUSPP Boost SUPP",
            effect() {
                return player[this.layer].points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(1),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "Super Ultra Super Prestige 13",
            description: "SUPP Boost SUSPP",
            effect() {
                return player['SUPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        21: {
            title: "Super Ultra Super Prestige 21",
            description: "x3 SUPP and x2 SUSPP and Gain 10% of SUPP/s and AutoBuy all SUPP Upgrades",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        22: {
            title: "Super Ultra Super Prestige 22",
            description: "SUSPP Boost Itself",
            effect() {
                return player[this.layer].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(25),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "Super Ultra Super Prestige 23",
            description: "SUPP Boost Itself and unlock Super Ultra Mega Prestige",
            effect() {
                return player['SUPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
    },
    autoUpgrade() {
        let auto = false
        
        if(hasUpgrade('SUMPrestige', 21)) auto = true

        return auto
    }
})

addLayer("SUMPrestige", {
    name: "Super Ultra Mega Prestige",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        reseted: false,
    }},
    color: "#8d3400",
    requires: new Decimal(100),
    resource: "Super Ultra Mega Prestige",
    baseResource: "Super Ultra Super Prestige",
    baseAmount() {return player['SUSPrestige'].points},
    type: "normal",
    exponent: new Decimal(0.8).times(new Decimal(32).pow(-7)),
    gainMult() {
        mult = new Decimal(1)

        if(hasUpgrade(this.layer, 13)) mult = mult.times(upgradeEffect(this.layer, 13))
        if(hasUpgrade(this.layer, 21)) mult = mult.times(2)
        if(hasUpgrade(this.layer, 22)) mult = mult.times(upgradeEffect(this.layer, 22))
            
        if(hasUpgrade('MUPrestige', 11)) mult = mult.times(2)
        if(hasUpgrade('MUPrestige', 12)) mult = mult.times(upgradeEffect('MUPrestige', 12))
        if(hasUpgrade('MUPrestige', 21)) mult = mult.times(3)
        if(hasUpgrade('MUPrestige', 23)) mult = mult.times(upgradeEffect('MUPrestige', 23))
        
        if(player['MiniSettings'].Mini3) return new Decimal(0)
        return mult
    },
    gainExp() {
        Exp = new Decimal(1)

        return Exp
    },
    passiveGeneration() {
        let auto = new Decimal(0)
        
        if(hasUpgrade('MUPrestige', 21)) auto = auto.add(0.1)

        return auto
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Super Ultra Super Prestige Time" },
        },
    },
    resetsNothing: true,
    onPrestige(gain) {
        player['SubPoints'].points = new Decimal(0)
        player['SubPrestige'].points = new Decimal(0)
        player['SubPrestige'].upgrades = []
        player['SuperPrestige'].points = new Decimal(0)
        player['SuperPrestige'].upgrades = []
        player['MegaPrestige'].points = new Decimal(0)
        player['MegaPrestige'].upgrades = []
        player['UltraPrestige'].points = new Decimal(0)
        player['UltraPrestige'].upgrades = []
        player['USPrestige'].points = new Decimal(0)
        player['USPrestige'].upgrades = []
        player['UMPrestige'].points = new Decimal(0)
        player['UMPrestige'].upgrades = []
        player['SUPrestige'].points = new Decimal(0)
        player['SUPrestige'].upgrades = []
        player['SUSPrestige'].points = new Decimal(0)
        player['SUSPrestige'].upgrades = []

        player[this.layer].reseted = true
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player['SubPoints'].points) + ' Points' },
        { "color": "#00acac", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SubPrestige'].points) + ' Prestige Points (PP)' },
        { "color": "#0000a7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SuperPrestige'].points) + ' Super Prestige Points (SPP)' },
        { "color": "#5a00cf", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['MegaPrestige'].points) + ' Mega Prestige Points (MPP)' },
        { "color": "#9e00e7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['UltraPrestige'].points) + ' Ultra Prestige Points (UPP)' },
        { "color": "#e100ff", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['USPrestige'].points) + ' Ultra Super Prestige Points (USPP)' },
        { "color": "#ff00c8", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['UMPrestige'].points) + ' Ultra Mega Prestige Points (UMPP)' },
        { "color": "#dd005c", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SUPrestige'].points) + ' Super Ultra Prestige Points (SUPP)' },
        { "color": "#ca002c", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SUSPrestige'].points) + ' Super Ultra Super Prestige Points (SUSPP)' },
        { "color": "#a30000", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Super Ultra Mega Prestige Points (SUMPP)' },
        { "color": "#8d3400", "font-size": "24px"}],
        "blank",
        ["prestige-button", "normal"],
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Super Ultra Mega Prestige 11",
            description: "x1,000 Points, x500 PP, x200 SPP, x100 MPP, x50 UPP, x20 USPP, x10 UMPP, x5 SUPP, x2 SUSPP, Gain 10% of SPP, UPP, and UMPP/s, and AutoBuy all PP, MPP, and USPP Upgrades",
            cost: new Decimal(1),
        },
        12: {
            title: "Super Ultra Mega Prestige 12",
            description: "SUMPP Boost SUSPP",
            effect() {
                return player[this.layer].points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(1),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "Super Ultra Mega Prestige 13",
            description: "SUSPP Boost SUMPP",
            effect() {
                return player['SUSPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        21: {
            title: "Super Ultra Mega Prestige 21",
            description: "x3 SUSPP and x2 SUMPP and Gain 10% of SUSPP/s and AutoBuy all SUSPP Upgrades",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        22: {
            title: "Super Ultra Mega Prestige 22",
            description: "SUMPP Boost Itself",
            effect() {
                return player[this.layer].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(25),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "Super Ultra Mega Prestige 23",
            description: "SUSPP Boost Itself and unlock Mega Ultra Prestige",
            effect() {
                return player['SUSPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
    },
    autoUpgrade() {
        let auto = false
        
        if(hasUpgrade('MUPrestige', 21)) auto = true

        return auto
    }
})

addLayer("MUPrestige", {
    name: "Mega Ultra Prestige",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        reseted: false,
    }},
    color: "#af7800",
    requires: new Decimal(100),
    resource: "Mega Ultra Prestige",
    baseResource: "Super Ultra Mega Prestige",
    baseAmount() {return player['SUMPrestige'].points},
    type: "normal",
    exponent: new Decimal(0.8).times(new Decimal(32).pow(-8)),
    gainMult() {
        mult = new Decimal(1)

        if(hasUpgrade(this.layer, 13)) mult = mult.times(upgradeEffect(this.layer, 13))
        if(hasUpgrade(this.layer, 21)) mult = mult.times(2)
        if(hasUpgrade(this.layer, 22)) mult = mult.times(upgradeEffect(this.layer, 22))
            
        //if(hasUpgrade('Prestige', 11)) mult = mult.times(2)
        //if(hasUpgrade('Prestige', 12)) mult = mult.times(upgradeEffect('Prestige', 12))
        //if(hasUpgrade('Prestige', 21)) mult = mult.times(3)
        //if(hasUpgrade('Prestige', 23)) mult = mult.times(upgradeEffect('Prestige', 23))
        
        if(player['MiniSettings'].Mini3) return new Decimal(0)
        return mult
    },
    gainExp() {
        Exp = new Decimal(1)

        return Exp
    },
    passiveGeneration() {
        let auto = new Decimal(0)
        
        //if(hasUpgrade('Prestige', 21)) auto = auto.add(0.1)

        return auto
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Super Ultra Super Prestige Time" },
        },
    },
    resetsNothing: true,
    onPrestige(gain) {
        player['SubPoints'].points = new Decimal(0)
        player['SubPrestige'].points = new Decimal(0)
        player['SubPrestige'].upgrades = []
        player['SuperPrestige'].points = new Decimal(0)
        player['SuperPrestige'].upgrades = []
        player['MegaPrestige'].points = new Decimal(0)
        player['MegaPrestige'].upgrades = []
        player['UltraPrestige'].points = new Decimal(0)
        player['UltraPrestige'].upgrades = []
        player['USPrestige'].points = new Decimal(0)
        player['USPrestige'].upgrades = []
        player['UMPrestige'].points = new Decimal(0)
        player['UMPrestige'].upgrades = []
        player['SUPrestige'].points = new Decimal(0)
        player['SUPrestige'].upgrades = []
        player['SUMPrestige'].points = new Decimal(0)
        player['SUMPrestige'].upgrades = []

        player[this.layer].reseted = true
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player['SubPoints'].points) + ' Points' },
        { "color": "#00acac", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SubPrestige'].points) + ' Prestige Points (PP)' },
        { "color": "#0000a7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SuperPrestige'].points) + ' Super Prestige Points (SPP)' },
        { "color": "#5a00cf", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['MegaPrestige'].points) + ' Mega Prestige Points (MPP)' },
        { "color": "#9e00e7", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['UltraPrestige'].points) + ' Ultra Prestige Points (UPP)' },
        { "color": "#e100ff", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['USPrestige'].points) + ' Ultra Super Prestige Points (USPP)' },
        { "color": "#ff00c8", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['UMPrestige'].points) + ' Ultra Mega Prestige Points (UMPP)' },
        { "color": "#dd005c", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SUPrestige'].points) + ' Super Ultra Prestige Points (SUPP)' },
        { "color": "#ca002c", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SUSPrestige'].points) + ' Super Ultra Super Prestige Points (SUSPP)' },
        { "color": "#a30000", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player['SUMPrestige'].points) + ' Super Ultra Mega Prestige Points (SUMPP)' },
        { "color": "#8d3400", "font-size": "24px"}],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Mega Ultra Prestige Points (MUPP)' },
        { "color": "#af7800", "font-size": "24px"}],
        "blank",
        ["prestige-button", "normal"],
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Mega Ultra Prestige 11",
            description: "x2,000 Points, x1,000 PP, x500 SPP, x200 MPP, x100 UPP, x50 USPP, x20 UMPP, x10 SUPP, x5 SUSPP, x2 SUMPP, Gain 10% of PP, MPP, UPP, And UMPP/s, and AutoBuy all PP, MPP, UPP, and UMPP Upgrades",
            cost: new Decimal(1),
        },
        12: {
            title: "Mega Ultra Prestige 12",
            description: "MUPP Boost SUMPP",
            effect() {
                return player[this.layer].points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(1),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "Mega Ultra Prestige 13",
            description: "SUMPP Boost MUPP",
            effect() {
                return player['SUMPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        21: {
            title: "Mega Ultra Prestige 21",
            description: "x3 SUMPP and x2 MUPP and Gain 10% of SUMPP/s and AutoBuy all SUMPP Upgrades",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        22: {
            title: "Mega Ultra Prestige 22",
            description: "MUPP Boost Itself",
            effect() {
                return player[this.layer].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(25),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "Mega Ultra Prestige 23",
            description: "SUMPP Boost Itself and unlock ??? Prestige",
            effect() {
                return player['SUMPrestige'].points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
    },
    autoUpgrade() {
        let auto = false
        
        //if(hasUpgrade('Prestige', 21)) auto = true

        return auto
    }
})
