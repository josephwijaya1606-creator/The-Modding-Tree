addLayer("AltGame", {
    name: "Alternate Game",
    symbol: "Alt",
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
    tooltip() {return "Alternate Game"},
    row: "ghost",
    layerShown() {return true},
    tabFormat: {
        "Main": {
            embedLayer: "AltMain",
            buttonStyle: {
                "color": "#b4b4b4",
                "border": "2px solid #b4b4b4",
            },
        },
        "Class Negative": {
            embedLayer: "AltNeg",
            buttonStyle: {
                "color": "#b4b4b4",
                "border": "2px solid #b4b4b4",
            },
            unlocked() {return hasUpgrade('AltTLG', 11)},
        },
    },
})

addLayer("AltMain", {
    name: "",
    symbol: "",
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
    row: "side",
    layerShown() {return false},
    tabFormat: {
        "TFirD": {
            embedLayer: "AltTFirD",
            buttonStyle: {
                "color": "#464646",
                "border": "2px solid #464646",
            },
        },
        "TLG": {
            embedLayer: "AltTLG",
            buttonStyle: {
                "color": "#e7fde8",
                "border": "2px solid #195719", 
            },
            unlocked() {return hasUpgrade('AltTFirD', 55)},
        },
    },
})

addLayer("AltNeg", {
    name: "",
    symbol: "",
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
    row: "side",
    layerShown() {return false},
    tabFormat: {
        "Neg": {
            embedLayer: "AltNEG",
            buttonStyle: {
                "color": "#8d1d8d",
                "border": "2px solid #8d1d8d",
            },
        },
        "UIP": {
            embedLayer: "AltUIP",
            buttonStyle: {
                "color": "#b900fc",
                "border": "2px solid #580C72",
            },
            unlocked() {return hasUpgrade('AltNEG', 55)},
        },
        "FLN": {
            embedLayer: "AltFLN",
            buttonStyle: {
                "color": "#ffffff",
                "border": "2px solid #00ff00",
            },
            unlocked() {return hasUpgrade('AltUIP', 55)},
        },
    },
})

addLayer("AltTFirD", {
    name: "",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#464646",
    requires: new Decimal(0),
    resource: "TFirD",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0,
    gainMult() {
        gain = new Decimal(1)

        let add = new Decimal(1)

        if(hasUpgrade(this.layer, 11)) add = add.add(1e30)
        if(hasUpgrade(this.layer, 12)) add = add.add(1)
        if(hasUpgrade(this.layer, 13)) add = add.add(0.5)
        if(hasUpgrade(this.layer, 14)) add = add.add(0.5)
        if(hasUpgrade(this.layer, 15)) add = add.add(0.5)
        if(hasUpgrade(this.layer, 21)) add = add.add(2.5)
        if(hasUpgrade(this.layer, 22)) add = add.add(3)
        if(hasUpgrade(this.layer, 23)) add = add.add(5)
        if(hasUpgrade(this.layer, 24)) add = add.add(5)
        if(hasUpgrade(this.layer, 25)) add = add.add(5)
        if(hasUpgrade(this.layer, 31)) add = add.add(25)
        if(hasUpgrade(this.layer, 32)) add = add.add(upgradeEffect(this.layer, 32))
        if(hasUpgrade(this.layer, 33)) add = add.add(100)
        if(hasUpgrade(this.layer, 34)) add = add.add(100)
        if(hasUpgrade(this.layer, 35)) add = add.add(250)
        if(hasUpgrade(this.layer, 41)) add = add.add(upgradeEffect(this.layer, 41))
        if(hasUpgrade(this.layer, 42)) add = add.add(upgradeEffect(this.layer, 42))
        if(hasUpgrade(this.layer, 43)) add = add.add(upgradeEffect(this.layer, 43))
        if(hasUpgrade(this.layer, 44)) add = add.add(upgradeEffect(this.layer, 44))
        if(hasUpgrade(this.layer, 45)) add = add.add(upgradeEffect(this.layer, 45))
        if(hasUpgrade(this.layer, 51)) add = add.add(5e3)
        if(hasUpgrade(this.layer, 52)) add = add.add(25e3)
        if(hasUpgrade(this.layer, 53)) add = add.add(upgradeEffect(this.layer, 53))
        if(hasUpgrade(this.layer, 54)) add = add.add(upgradeEffect(this.layer, 54))

        if(hasUpgrade('AltNEG', 22)) add = add.add(upgradeEffect('AltNEG', 22)[1])
        if(hasUpgrade('AltNEG', 23)) add = add.add(upgradeEffect('AltNEG', 23)[1])
        if(hasUpgrade('AltNEG', 24)) add = add.add(100e6)
        if(hasUpgrade('AltNEG', 25)) add = add.add(1e9)
        if(hasUpgrade('AltNEG', 31)) add = add.add(upgradeEffect('AltNEG', 31)[1])
        if(hasUpgrade('AltNEG', 32)) add = add.add(upgradeEffect('AltNEG', 32)[1])
        if(hasUpgrade('AltNEG', 34)) add = add.add(upgradeEffect('AltNEG', 34)[1])
        if(hasUpgrade('AltNEG', 42)) add = add.add(2.5e11)
        if(hasUpgrade('AltNEG', 43)) add = add.add(1e12)
        if(hasUpgrade('AltNEG', 51)) add = add.add(1e13)
        if(hasUpgrade('AltNEG', 52)) add = add.add(-1)
        if(hasUpgrade('AltNEG', 54)) add = add.add(3.1415)
            
        if(hasUpgrade('AltUIP', 21)) add = add.add(upgradeEffect('AltUIP', 21)[1])
        if(hasUpgrade('AltUIP', 24)) add = add.add(upgradeEffect('AltUIP', 24))
        if(hasUpgrade('AltUIP', 32)) add = add.add(upgradeEffect('AltUIP', 32))
        if(hasUpgrade('AltUIP', 42)) add = add.add(upgradeEffect('AltUIP', 42))
        if(hasUpgrade('AltUIP', 51)) add = add.add(1e18)
        if(hasUpgrade('AltUIP', 52)) add = add.add(5e18)
        if(hasUpgrade('AltUIP', 53)) add = add.add(25e18)
            
        if(hasUpgrade('AltFLN', 32)) add = add.add(upgradeEffect('AltFLN', 32))
        if(hasUpgrade('AltFLN', 33)) add = add.add(upgradeEffect('AltFLN', 33))
        if(hasUpgrade('AltFLN', 51)) add = add.add(1e25)

        let mult = new Decimal(1)

        let exp = new Decimal(1)
        
        let raw = new Decimal(0)

        gain = add.times(mult).pow(exp).add(raw)
        
        if(player['MiniSettings'].AltGame) return new Decimal(0)
        return gain.times(100)
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Alternate Game of Same Idea" },
        },
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' TFirD' },
        { "color": "#464646", "font-size": "24px"}],
        ["display-text",
        function() { return 'You gain +' + format(getResetGain(this.layer).times(0.01)) + ' TFirD/s' },
        { "color": "#464646", "font-size": "16px"}],
        "blank",
        "blank",
        "upgrades",
    ],
    passiveGeneration() {
        let Gen = 0.01
        return Gen
    },
    upgrades: {
        11: {
            title: "TFirD 1",
            description: "+1 TFirD Gain",
            cost: new Decimal(5),
        },
        12: {
            title: "TFirD 2",
            description: "+1 TFirD Gain again",
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "TFirD 3",
            description: "+0.5 TFirD Gain",
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        14: {
            title: "TFirD 4",
            description: "+0.5 TFirD Gain again",
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        15: {
            title: "TFirD 5",
            description: "+0.499.. TFirD Gain",
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 14)},
        },
        21: {
            title: "TFirD 6",
            description: "+2.5 TFirD Gain",
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 15)},
        },
        22: {
            title: "TFirD 7",
            description: "+3 TFirD Gain",
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "TFirD 8",
            description: "+5 TFirD Gain",
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
        24: {
            title: "TFirD 9",
            description: "+5 TFirD Gain again",
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 23)},
        },
        25: {
            title: "TFirD 10",
            description: "+5 TFirD Gain again again",
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 24)},
        },
        31: {
            title: "TFirD 11",
            description: "+25 TFirD Gain",
            cost: new Decimal(100),
            unlocked() {return hasUpgrade(this.layer, 25)},
        },
        32: {
            title: "TFirD 12",
            description: "For Every Digit of TFirD +10 TFirD Gain",
            effect() {
                return new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(10)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(100),
            unlocked() {return hasUpgrade(this.layer, 31)},
        },
        33: {
            title: "TFirD 13",
            description: "+100 TFirD Gain",
            cost: new Decimal(1e3),
            unlocked() {return hasUpgrade(this.layer, 32)},
        },
        34: {
            title: "TFirD 14",
            description: "+100 TFirD Gain again",
            cost: new Decimal(1e3),
            unlocked() {return hasUpgrade(this.layer, 33)},
        },
        35: {
            title: "TFirD 15",
            description: "+250 TFirD Gain",
            cost: new Decimal(1e3),
            unlocked() {return hasUpgrade(this.layer, 34)},
        },
        41: {
            title: "TFirD 16",
            description: "For Every Digit of TFirD +250 TFirD Gain",
            effect() {
                return new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(250)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(2e3),
            unlocked() {return hasUpgrade(this.layer, 35)},
        },
        42: {
            title: "TFirD 17",
            description: "For Every Digit of TFirD +250 TFirD Gain again",
            effect() {
                return new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(250)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(5e3),
            unlocked() {return hasUpgrade(this.layer, 41)},
        },
        43: {
            title: "TFirD 18",
            description: "For Every Digit of TFirD +250 TFirD Gain again again",
            effect() {
                return new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(250)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(5e3),
            unlocked() {return hasUpgrade(this.layer, 42)},
        },
        44: {
            title: "TFirD 19",
            description: "For Every Digit of TFirD +1,000 TFirD Gain",
            effect() {
                return new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(1e3)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(15e3),
            unlocked() {return hasUpgrade(this.layer, 43)},
        },
        45: {
            title: "TFirD 20",
            description: "For Every Digit of TFirD +5,000 TFirD Gain",
            effect() {
                return new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(5e3)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(50e3),
            unlocked() {return hasUpgrade(this.layer, 44)},
        },
        51: {
            title: "TFirD 21",
            description: "+5,000 TFirD Gain",
            cost: new Decimal(250e3),
            unlocked() {return hasUpgrade(this.layer, 45)},
        },
        52: {
            title: "TFirD 22",
            description: "+25,000 TFirD Gain",
            cost: new Decimal(250e3),
            unlocked() {return hasUpgrade(this.layer, 51)},
        },
        53: {
            title: "TFirD 23",
            description: "For Every Digit of TFirD +50,000 TFirD Gain",
            effect() {
                return new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(50e3)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(250e3),
            unlocked() {return hasUpgrade(this.layer, 52)},
        },
        54: {
            title: "TFirD 24",
            description: "For Every Digit of TFirD +1,000,000 TFirD Gain",
            effect() {
                return new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(1e6)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(1e6),
            unlocked() {return hasUpgrade(this.layer, 53)},
        },
        55: {
            title: "TFirD 25",
            description: "Unlock TLG",
            cost: new Decimal(10e6),
            unlocked() {return hasUpgrade(this.layer, 54)},
        },
    },
})

addLayer("AltTLG", {
    name: "",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#195719",
    requires: new Decimal(1e1000),
    resource: "TLG",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0,
    gainMult() {
        gain = new Decimal(1)
        
        if(player['MiniSettings'].AltGame) return new Decimal(0)
        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Alternate Game of Same Idea" },
        },
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' TLG (Based on Total Progress)' },
        { "color": "#e7fde8", "font-size": "24px"}],
        "blank",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "TLG 1",
            description: "Unlock Class Negative",
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(1)},
            pay: new Decimal(0),
        },
        12: {
            title: "TLG 2",
            description: "???",
            cost: new Decimal(10),
            canAfford() {return player[this.layer].points.gte(10)},
            pay: new Decimal(0),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
    },
    automate() {
        let Number = player['AltNEG'].points.add(1).log10().add(player['AltCSH'].points.add(1).log10()).add(player['AltUIP'].points.add(1).log10()).add(player['AltFLN'].points.add(1).log10()).add(1).log(1e3).add(1)

        if(hasUpgrade('AltFLN', 53)) Number = Number.add(0.025)

        player[this.layer].points = Number
    },
})

addLayer("AltNEG", {
    name: "",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#8d1d8d",
    requires: new Decimal(0),
    resource: "Neg",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0,
    gainMult() {
        gain = new Decimal(1)

        let add = new Decimal(0)
        if(hasUpgrade('AltTLG', 11)) add = add.add(1)
            
        if(hasUpgrade(this.layer, 11)) add = add.add(1)
        if(hasUpgrade(this.layer, 12)) add = add.add(2)
        if(hasUpgrade(this.layer, 13)) add = add.add(2)
        if(hasUpgrade(this.layer, 14)) add = add.add(5)
        if(hasUpgrade(this.layer, 15)) add = add.add(5)
        if(hasUpgrade(this.layer, 21)) add = add.add(upgradeEffect(this.layer, 21))
        if(hasUpgrade(this.layer, 22)) add = add.add(upgradeEffect(this.layer, 22)[2])
        if(hasUpgrade(this.layer, 23)) add = add.add(upgradeEffect(this.layer, 23)[2])
        if(hasUpgrade(this.layer, 24)) add = add.add(100)
        if(hasUpgrade(this.layer, 25)) add = add.add(500)
        if(hasUpgrade(this.layer, 31)) add = add.add(upgradeEffect(this.layer, 31)[2])
        if(hasUpgrade(this.layer, 32)) add = add.add(upgradeEffect(this.layer, 32)[2])
        if(hasUpgrade(this.layer, 34)) add = add.add(upgradeEffect(this.layer, 34)[2])
        if(hasUpgrade(this.layer, 42)) add = add.add(100e3)
        if(hasUpgrade(this.layer, 43)) add = add.add(1e6)
        if(hasUpgrade(this.layer, 44)) add = add.add(upgradeEffect(this.layer, 44)[2])
        if(hasUpgrade(this.layer, 51)) add = add.add(5e6)
        if(hasUpgrade(this.layer, 52)) add = add.add(-1)
        if(hasUpgrade(this.layer, 53)) add = add.add(upgradeEffect(this.layer, 53)[2])
        if(hasUpgrade(this.layer, 54)) add = add.add(3.1415)
            
        if(hasUpgrade('AltUIP', 21)) add = add.add(upgradeEffect('AltUIP', 21)[2])
        if(hasUpgrade('AltUIP', 25)) add = add.add(upgradeEffect('AltUIP', 25)[1])
        if(hasUpgrade('AltUIP', 33)) add = add.add(upgradeEffect('AltUIP', 33))
        if(hasUpgrade('AltUIP', 43)) add = add.add(upgradeEffect('AltUIP', 43))
        if(hasUpgrade('AltUIP', 51)) add = add.add(1e12)
        if(hasUpgrade('AltUIP', 52)) add = add.add(5e12)
        if(hasUpgrade('AltUIP', 53)) add = add.add(25e12)
            
        if(hasUpgrade('AltFLN', 31)) add = add.add(upgradeEffect('AltFLN', 31))
        if(hasUpgrade('AltFLN', 34)) add = add.add(upgradeEffect('AltFLN', 34))
        if(hasUpgrade('AltFLN', 51)) add = add.add(1e16)

        let mult = new Decimal(1)

        let exp = new Decimal(1)
        
        let raw = new Decimal(0)

        gain = add.times(mult).pow(exp).add(raw)
        
        if(player['MiniSettings'].AltGame) return new Decimal(0)
        return gain.times(100)
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Negative Gain (Upgrade Costs Are Negative)" },
        },
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points.times(-1)) + ' Neg' },
        { "color": "#8d1d8d", "font-size": "24px"}],
        ["display-text",
        function() { return 'You gain -' + format(getResetGain(this.layer).times(0.01)) + ' Neg/s' },
        { "color": "#8d1d8d", "font-size": "16px"}],
        ["display-text",
        function() { if(hasUpgrade(this.layer, 33)) return 'You have ' + format(player['AltCSH'].points) + ' $' },
        { "color": "#49d845", "font-size": "24px"}],
        ["display-text",
        function() { if(hasUpgrade(this.layer, 33)) return 'You gain +' + format(getResetGain('AltCSH').times(0.01)) + ' $/s' },
        { "color": "#49d845", "font-size": "16px"}],
        "blank",
        "blank",
        "upgrades",
    ],
    passiveGeneration() {
        let Gen = 0.01
        return Gen
    },
    upgrades: {
        11: {
            title: "Neg 1",
            description: "-1 Neg Gain",
            cost: new Decimal(5),
        },
        12: {
            title: "Neg 2",
            description: "-1 Neg Gain",
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "Neg 3",
            description: "-2 Neg Gain",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        14: {
            title: "Neg 4",
            description: "-5 Neg Gain",
            cost: new Decimal(25),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        15: {
            title: "Neg 5",
            description: "-5 Neg Gain",
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 14)},
        },
        21: {
            title: "Neg 6",
            description: "For Every Digit of Neg -5 Neg Gain",
            effect() {
                return new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(5)
            },
            effectDisplay() {return "-"+format(upgradeEffect(this.layer, this.id))+" Neg Gain"},
            cost: new Decimal(50),
            unlocked() {return hasUpgrade(this.layer, 15)},
        },
        22: {
            title: "Neg 7",
            description: "For Every Digit of TFirD +1,000,000 TFirD Gain and -5 Neg Gain",
            effect() {
                return {1: new Decimal.floor(player['AltTFirD'].points.add(1).log10().add(1)).times(1e6), 2: new Decimal.floor(player['AltTFirD'].points.add(1).log10().add(1)).times(5)}
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id)[1])+" TFirD Gain and -"+format(upgradeEffect(this.layer, this.id)[2])+" Neg Gain"},
            cost: new Decimal(200),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "Neg 8",
            description: "For Every Digit of Neg +5,000,000 TFirD Gain and -10 Neg Gain",
            effect() {
                return {1: new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(5e6), 2: new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(10)}
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id)[1])+" TFirD Gain and -"+format(upgradeEffect(this.layer, this.id)[2])+" Neg Gain"},
            cost: new Decimal(1e3),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
        24: {
            title: "Neg 9",
            description: "-100 Neg Gain and +100,000,000 TFirD Gain",
            cost: new Decimal(2.5e3),
            unlocked() {return hasUpgrade(this.layer, 23)},
        },
        25: {
            title: "Neg 10",
            description: "-500 Neg Gain and +1e9 TFirD Gain",
            cost: new Decimal(5e3),
            unlocked() {return hasUpgrade(this.layer, 24)},
        },
        31: {
            title: "Neg 11",
            description: "For Every Digit of TFirD +1e9 TFirD Gain and -1,000 Neg Gain",
            effect() {
                return {1: new Decimal.floor(player['AltTFirD'].points.add(1).log10().add(1)).times(1e9), 2: new Decimal.floor(player['AltTFirD'].points.add(1).log10().add(1)).times(1e3)}
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id)[1])+" TFirD Gain and -"+format(upgradeEffect(this.layer, this.id)[2])+" Neg Gain"},
            cost: new Decimal(10e3),
            unlocked() {return hasUpgrade(this.layer, 25)},
        },
        32: {
            title: "Neg 12",
            description: "For Every Digit of Neg +5e9 TFirD Gain and -2,000 Neg Gain",
            effect() {
                return {1: new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(1e9), 2: new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(2e3)}
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id)[1])+" TFirD Gain and -"+format(upgradeEffect(this.layer, this.id)[2])+" Neg Gain"},
            cost: new Decimal(250e3),
            unlocked() {return hasUpgrade(this.layer, 31)},
        },
        33: {
            title: "Neg 13 / $ 0",
            description: "Unlock Ca$h and +1$ Gain",
            cost: new Decimal(500e3),
            unlocked() {return hasUpgrade(this.layer, 32)},
        },
        34: {
            title: "$ 1",
            description: "For Every Digit of $ +1e10 TFirD Gain and -10,000 Neg Gain",
            effect() {
                return {1: new Decimal.floor(player['AltCSH'].points.add(1).log10().add(1)).times(10e9), 2: new Decimal.floor(player['AltCSH'].points.add(1).log10().add(1)).times(2e3)}
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id)[1])+" TFirD Gain and -"+format(upgradeEffect(this.layer, this.id)[2])+" Neg Gain"},
            currencyLayer: "AltCSH",
            currencyInternalName: "points",
            currencyDisplayName: "$",
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 33)},
        },
        35: {
            title: "$ 2",
            description: "For Every Digit of Neg +5 $ Gain",
            effect() {
                return new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(5)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" $ Gain"},
            currencyLayer: "AltCSH",
            currencyInternalName: "points",
            currencyDisplayName: "$",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 34)},
        },
        41: {
            title: "$ 3",
            description: "For Every Digit of TFirD +5 $ Gain",
            effect() {
                return new Decimal.floor(player['AltTFirD'].points.add(1).log10().add(1)).times(5)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" $ Gain"},
            currencyLayer: "AltCSH",
            currencyInternalName: "points",
            currencyDisplayName: "$",
            cost: new Decimal(250),
            unlocked() {return hasUpgrade(this.layer, 35)},
        },
        42: {
            title: "Neg 14",
            description: "+2.5e11 TFirD Gain, -100,000 Neg Gain, and +100 $ Gain",
            cost: new Decimal(1e6),
            unlocked() {return hasUpgrade(this.layer, 41)},
        },
        43: {
            title: "$ 4",
            description: "+1e12 TFirD Gain, -1,000,000 Neg Gain, and +1,000 $ Gain",
            currencyLayer: "AltCSH",
            currencyInternalName: "points",
            currencyDisplayName: "$",
            cost: new Decimal(3.333e3),
            unlocked() {return hasUpgrade(this.layer, 42)},
        },
        44: {
            title: "Neg 15 / $ 5",
            description: "For Every Digit of TFirD +1,000 $ Gain and -1,000,000 Neg",
            effect() {
                return {1: new Decimal.floor(player['AltTFirD'].points.add(1).log10().add(1)).times(1e3), 2: new Decimal.floor(player['AltTFirD'].points.add(1).log10().add(1)).times(1e6)}
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id)[1])+" $ Gain and -"+format(upgradeEffect(this.layer, this.id)[2])+" Neg Gain"},
            currencyDisplayName: "Neg and 10,000 $",
            cost: new Decimal(10e6),
            canAfford() {return player[this.layer].points.gte(10e6) && player['AltCSH'].points.gte(10e3)},
            onPurchase() {
                player['AltCSH'].points = player['AltCSH'].points.add(-10e3)
            },
            unlocked() {return hasUpgrade(this.layer, 43)},
        },
        45: {
            title: "$ 6",
            description: "+50,000 $ Gain",
            currencyLayer: "AltCSH",
            currencyInternalName: "points",
            currencyDisplayName: "$",
            cost: new Decimal(200e3),
            unlocked() {return hasUpgrade(this.layer, 44)},
        },
        51: {
            title: "Neg 16 / $ 7",
            description: "+1e13 TFirD Gain, -5,000,000 Neg Gain, and +100,000 $ Gain",
            currencyDisplayName: "Neg and 1,000,000 $",
            cost: new Decimal(500e6),
            canAfford() {return player[this.layer].points.gte(500e6) && player['AltCSH'].points.gte(1e6)},
            onPurchase() {
                player['AltCSH'].points = player['AltCSH'].points.add(-1e6)
            },
            unlocked() {return hasUpgrade(this.layer, 45)},
        },
        52: {
            title: "Neg 17 / $ 8",
            description: "-1 TFirD Gain, +1 Neg Gain, and -1 $ Gain",
            currencyDisplayName: "Neg and 5,000,000 $",
            cost: new Decimal(500e6),
            canAfford() {return player[this.layer].points.gte(500e6) && player['AltCSH'].points.gte(5e6)},
            onPurchase() {
                player['AltCSH'].points = player['AltCSH'].points.add(-5e6)
            },
            unlocked() {return hasUpgrade(this.layer, 51)},
        },
        53: {
            title: "Neg 18",
            description: "For Every Digit of $ +100,000 $ Gain and -10,000,000 Neg",
            effect() {
                return {1: new Decimal.floor(player['AltCSH'].points.add(1).log10().add(1)).times(100e3), 2: new Decimal.floor(player['AltCSH'].points.add(1).log10().add(1)).times(10e6)}
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id)[1])+" $ Gain and -"+format(upgradeEffect(this.layer, this.id)[2])+" Neg Gain"},
            cost: new Decimal(500e6),
            unlocked() {return hasUpgrade(this.layer, 52)},
        },
        54: {
            title: "Neg 19 / $ 9",
            description: "+3.1415 TFirD Gain, -3.1415 Neg Gain, and +3.1415 $ Gain",
            currencyDisplayName: "Neg and 10,000,000 $",
            cost: new Decimal(1e9),
            canAfford() {return player[this.layer].points.gte(1e9) && player['AltCSH'].points.gte(10e6)},
            onPurchase() {
                player['AltCSH'].points = player['AltCSH'].points.add(-10e6)
            },
            unlocked() {return hasUpgrade(this.layer, 53)},
        },
        55: {
            title: "Neg 20 / $ 10",
            description: "Unlock Unimpossible",
            currencyDisplayName: "Neg and 10,000,000 $",
            cost: new Decimal(1e9),
            canAfford() {return player[this.layer].points.gte(1e9) && player['AltCSH'].points.gte(10e6)},
            onPurchase() {
                player['AltCSH'].points = player['AltCSH'].points.add(-10e6)
            },
            unlocked() {return hasUpgrade(this.layer, 54)},
        },
    },
})

addLayer("AltCSH", {
    name: "",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#21671f",
    requires: new Decimal(0),
    resource: "Ca$h",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0,
    gainMult() {
        gain = new Decimal(1)

        let add = new Decimal(0)
        if(hasUpgrade('AltNEG', 33)) add = add.add(1)
        if(hasUpgrade('AltNEG', 35)) add = add.add(upgradeEffect('AltNEG', 35))
        if(hasUpgrade('AltNEG', 41)) add = add.add(upgradeEffect('AltNEG', 41))
        if(hasUpgrade('AltNEG', 42)) add = add.add(100)
        if(hasUpgrade('AltNEG', 43)) add = add.add(1e3)
        if(hasUpgrade('AltNEG', 44)) add = add.add(upgradeEffect('AltNEG', 44)[1])
        if(hasUpgrade('AltNEG', 45)) add = add.add(50e3)
        if(hasUpgrade('AltNEG', 51)) add = add.add(100e3)
        if(hasUpgrade('AltNEG', 52)) add = add.add(-1)
        if(hasUpgrade('AltNEG', 53)) add = add.add(upgradeEffect('AltNEG', 53)[1])
        if(hasUpgrade('AltNEG', 54)) add = add.add(3.1415)
            
        if(hasUpgrade('AltUIP', 21)) add = add.add(upgradeEffect('AltUIP', 21)[2])
        if(hasUpgrade('AltUIP', 25)) add = add.add(upgradeEffect('AltUIP', 25)[2])
        if(hasUpgrade('AltUIP', 34)) add = add.add(upgradeEffect('AltUIP', 34))
        if(hasUpgrade('AltUIP', 44)) add = add.add(upgradeEffect('AltUIP', 44))
        if(hasUpgrade('AltUIP', 51)) add = add.add(1e9)
        if(hasUpgrade('AltUIP', 52)) add = add.add(5e9)
        if(hasUpgrade('AltUIP', 53)) add = add.add(25e9)
            
        if(hasUpgrade('AltFLN', 25)) add = add.add(upgradeEffect('AltFLN', 25))
        if(hasUpgrade('AltFLN', 35)) add = add.add(upgradeEffect('AltFLN', 35))
        if(hasUpgrade('AltFLN', 51)) add = add.add(1e13)

        let mult = new Decimal(1)

        let exp = new Decimal(1)
        
        let raw = new Decimal(0)

        gain = add.times(mult).pow(exp).add(raw)
        
        if(player['MiniSettings'].AltGame) return new Decimal(0)
        return gain.times(100)
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "side",
    layerShown() {return false},
    passiveGeneration() {
        let Gen = 0.01
        return Gen
    },
})

addLayer("AltUIP", {
    name: "",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#580C72",
    requires: new Decimal(0),
    resource: "UIP",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0,
    gainMult() {
        gain = new Decimal(1)

        let add = new Decimal(0)
        if(hasUpgrade('AltNEG', 55)) add = add.add(1)
            
        if(hasUpgrade(this.layer, 11)) add = add.add(1)
        if(hasUpgrade(this.layer, 12)) add = add.add(1)
        if(hasUpgrade(this.layer, 13)) add = add.add(2)
        if(hasUpgrade(this.layer, 14)) add = add.add(upgradeEffect(this.layer, 14))
        if(hasUpgrade(this.layer, 15)) add = add.add(upgradeEffect(this.layer, 15))
        if(hasUpgrade(this.layer, 21)) add = add.add(upgradeEffect(this.layer, 21)[3])
        if(hasUpgrade(this.layer, 22)) add = add.add(upgradeEffect(this.layer, 22))
        if(hasUpgrade(this.layer, 23)) add = add.add(upgradeEffect(this.layer, 23))
        if(hasUpgrade(this.layer, 31)) add = add.add(10e3)
        if(hasUpgrade(this.layer, 35)) add = add.add(upgradeEffect(this.layer, 35))
        if(hasUpgrade(this.layer, 41)) add = add.add(100e3)
        if(hasUpgrade(this.layer, 45)) add = add.add(upgradeEffect(this.layer, 45))
        if(hasUpgrade(this.layer, 51)) add = add.add(1e6)
        if(hasUpgrade(this.layer, 52)) add = add.add(5e6)
        if(hasUpgrade(this.layer, 53)) add = add.add(25e6)
        if(hasUpgrade(this.layer, 54)) add = add.add(100e6)
            
        if(hasUpgrade('AltFLN', 24)) add = add.add(upgradeEffect('AltFLN', 24))
        if(hasUpgrade('AltFLN', 41)) add = add.add(upgradeEffect('AltFLN', 41))
        if(hasUpgrade('AltFLN', 51)) add = add.add(1e11)

        let mult = new Decimal(1)

        let exp = new Decimal(1)
        
        let raw = new Decimal(0)

        gain = add.times(mult).pow(exp).add(raw)
        
        if(player['MiniSettings'].AltGame) return new Decimal(0)
        return gain.times(100)
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Fully Possible" },
        },
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' UIP' },
        { "color": "#b900fc", "font-size": "24px"}],
        ["display-text",
        function() { return 'You gain +' + format(getResetGain(this.layer).times(0.01)) + ' UIP/s' },
        { "color": "#b900fc", "font-size": "16px"}],
        "blank",
        "blank",
        "upgrades",
    ],
    passiveGeneration() {
        let Gen = 0.01
        return Gen
    },
    upgrades: {
        11: {
            title: "UIP 1",
            description: "+1 UIP Gain",
            cost: new Decimal(5),
        },
        12: {
            title: "UIP 2",
            description: "+1 UIP Gain",
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "UIP 3",
            description: "+2 UIP Gain",
            cost: new Decimal(5),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        14: {
            title: "UIP 4",
            description: "For Every Digit of UIP +10 UIP Gain",
            effect() {
                return new Decimal.floor(player[this.layer].points.add(1).log10().add(1)).times(10)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" UIP Gain"},
            cost: new Decimal(10),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        15: {
            title: "UIP 5",
            description: "+[(Log10(UIP + 1) + 1) * 25] UIP Gain",
            effect() {
                return player[this.layer].points.add(1).log10().add(1).times(25)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" UIP Gain"},
            cost: new Decimal(100),
            unlocked() {return hasUpgrade(this.layer, 14)},
        },
        21: {
            title: "UIP 6",
            description: "+[(Log10(UIP + 1) + 1) * 1e14] TFD Gain, -[(Log10(UIP + 1) + 1) * 1,000,000] Neg Gain and $ Gain, and +[(Log10(UIP + 1) + 1) * 100] UIP Gain",
            effect() {
                return {1: player[this.layer].points.add(1).log10().add(1).times(1e14), 2: player[this.layer].points.add(1).log10().add(1).times(1e6), 3: player[this.layer].points.add(1).log10().add(1).times(100)}
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id)[1])+" TFD Gain, +"+format(upgradeEffect(this.layer, this.id)[2])+" Neg Gain, +"+format(upgradeEffect(this.layer, this.id)[2])+" $ Gain, and +"+format(upgradeEffect(this.layer, this.id)[3])+" UIP Gain"},
            cost: new Decimal(1e3),
            unlocked() {return hasUpgrade(this.layer, 15)},
        },
        22: {
            title: "UIP 7",
            description: "+[((Log10(TFD + 1) + 1) + (Log10(Neg * -1 + 1) + 1) + (Log10($ + 1) + 1)) * 25] UIP Gain",
            effect() {
                return player['AltTFirD'].points.add(1).log10().add(1).add(player['AltNeg'].points.add(1).log10().add(1)).add(player['AltCSH'].points.add(1).log10().add(1)).times(25)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" UIP Gain"},
            cost: new Decimal(5e3),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "UIP 8",
            description: "+[(Log10(UIP + 1) + 1) * 500] UIP Gain",
            effect() {
                return player[this.layer].points.add(1).log10().add(1).times(500)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" UIP Gain"},
            cost: new Decimal(10e3),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
        24: {
            title: "UIP 9",
            description: "+[(Log10(TFirD + 1) + 1) * 1e15] TFirD Gain",
            effect() {
                return player['AltTFirD'].points.add(1).log10().add(1).times(1e15)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(50e3),
            unlocked() {return hasUpgrade(this.layer, 23)},
        },
        25: {
            title: "UIP 10",
            description: "+[((Log10(Neg * -1 + 1) + 1) + (Log10($ + 1) + 1)) * 5,000,000] Neg Gain and +[((Log10(Neg + 1) + 1) + (Log10($ + 1) + 1)) * 500,000] $ Gain",
            effect() {
                return {1: player['AltNeg'].points.add(1).log10().add(1).add(player['AltCSH'].points.add(1).log10().add(1)).times(5e6), 2: player['AltNeg'].points.add(1).log10().add(1).add(player['AltCSH'].points.add(1).log10().add(1)).times(500e3)}
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id)[1])+" Neg Gain and +"+format(upgradeEffect(this.layer, this.id)[2])+" $ Gain"},
            cost: new Decimal(50e3),
            unlocked() {return hasUpgrade(this.layer, 24)},
        },
        31: {
            title: "UIP 11",
            description: "+10,000 UIP Gain",
            cost: new Decimal(50e3),
            unlocked() {return hasUpgrade(this.layer, 25)},
        },
        32: {
            title: "UIP 12",
            description: "+[((log10(TFirD + 1) + 1) + (log10(Neg * -1 + 1) + 1) + (log10($ + 1) + 1) + (log10(UIP + 1) + 1)) * 2.5e15] TFirD Gain",
            effect() {
                return player['AltTFirD'].points.add(1).log10().add(1).add(player['AltNeg'].points.add(1).log10().add(1)).add(player['AltCSH'].points.add(1).log10().add(1)).add(player[this.layer].points.add(1).log10().add(1)).times(2.5e15)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(100e3),
            unlocked() {return hasUpgrade(this.layer, 31)},
        },
        33: {
            title: "UIP 13",
            description: "-[((log10(TFirD + 1) + 1) + (log10(Neg * -1 + 1) + 1) + (log10($ + 1) + 1) + (log10(UIP + 1) + 1)) * 500,000,000] Neg Gain",
            effect() {
                return player['AltTFirD'].points.add(1).log10().add(1).add(player['AltNeg'].points.add(1).log10().add(1)).add(player['AltCSH'].points.add(1).log10().add(1)).add(player[this.layer].points.add(1).log10().add(1)).times(500e6)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" Neg Gain"},
            cost: new Decimal(100e3),
            unlocked() {return hasUpgrade(this.layer, 32)},
        },
        34: {
            title: "UIP 14",
            description: "+[((log10(TFirD + 1) + 1) + (log10(Neg * -1 + 1) + 1) + (log10($ + 1) + 1) + (log10(UIP + 1) + 1)) * 1,000,000] $ Gain",
            effect() {
                return player['AltTFirD'].points.add(1).log10().add(1).add(player['AltNeg'].points.add(1).log10().add(1)).add(player['AltCSH'].points.add(1).log10().add(1)).add(player[this.layer].points.add(1).log10().add(1)).times(1e6)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" $ Gain"},
            cost: new Decimal(100e3),
            unlocked() {return hasUpgrade(this.layer, 33)},
        },
        35: {
            title: "UIP 15",
            description: "+[((log10(TFirD + 1) + 1) + (log10(Neg * -1 + 1) + 1) + (log10($ + 1) + 1) + (log10(UIP + 1) + 1)) * 1,000] UIP Gain",
            effect() {
                return player['AltTFirD'].points.add(1).log10().add(1).add(player['AltNeg'].points.add(1).log10().add(1)).add(player['AltCSH'].points.add(1).log10().add(1)).add(player[this.layer].points.add(1).log10().add(1)).times(1e3)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" UIP Gain"},
            cost: new Decimal(100e3),
            unlocked() {return hasUpgrade(this.layer, 34)},
        },
        41: {
            title: "UIP 16",
            description: "+100,000 UIP Gain",
            cost: new Decimal(1e6),
            unlocked() {return hasUpgrade(this.layer, 35)},
        },
        42: {
            title: "UIP 17",
            description: "+[50,000,000^(TLG^3 - 1)] TFirD Gain",
            effect() {
                return new Decimal(50e6).pow(player['AltTLG'].points.pow(3).add(-1))
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(1e6),
            unlocked() {return hasUpgrade(this.layer, 41)},
        },
        43: {
            title: "UIP 18",
            description: "-[100,000^(TLG^3 - 1)] Neg Gain",
            effect() {
                return new Decimal(100e3).pow(player['AltTLG'].points.pow(3).add(-1))
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" Neg Gain"},
            cost: new Decimal(1e6),
            unlocked() {return hasUpgrade(this.layer, 42)},
        },
        44: {
            title: "UIP 19",
            description: "+[10,000^(TLG^3 - 1)] $ Gain",
            effect() {
                return new Decimal(10e3).pow(player['AltTLG'].points.pow(3).add(-1))
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" $ Gain"},
            cost: new Decimal(1e6),
            unlocked() {return hasUpgrade(this.layer, 43)},
        },
        45: {
            title: "UIP 20",
            description: "+[500^(TLG^3 - 1)] UIP Gain",
            effect() {
                return new Decimal(500).pow(player['AltTLG'].points.pow(3).add(-1))
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" UIP Gain"},
            cost: new Decimal(1e6),
            unlocked() {return hasUpgrade(this.layer, 44)},
        },
        51: {
            title: "UIP 21",
            description: "+1e18 TFirD Gain, -1e12 Neg Gain, +1e9 $ Gain, and +1,000,000 UIP Gain",
            cost: new Decimal(10e6),
            unlocked() {return hasUpgrade(this.layer, 45)},
        },
        52: {
            title: "UIP 22",
            description: "+5e18 TFirD Gain, -5e12 Neg Gain, +5e9 $ Gain, and +5,000,000 UIP Gain",
            cost: new Decimal(10e6),
            unlocked() {return hasUpgrade(this.layer, 51)},
        },
        53: {
            title: "UIP 23",
            description: "+2.5e19 TFirD Gain, -2.5e13 Neg Gain, +2.5e10 $ Gain, and +25,000,000 UIP Gain",
            cost: new Decimal(50e6),
            unlocked() {return hasUpgrade(this.layer, 52)},
        },
        54: {
            title: "UIP 24",
            description: "+100,000,000 UIP Gain",
            cost: new Decimal(200e6),
            unlocked() {return hasUpgrade(this.layer, 53)},
        },
        55: {
            title: "UIP 25",
            description: "Unlock Friendliness",
            cost: new Decimal(1e9),
            unlocked() {return hasUpgrade(this.layer, 54)},
        },
    },
})

addLayer("AltFLN", {
    name: "",
    symbol: "",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#00ff00",
    requires: new Decimal(0),
    resource: "FLN",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0,
    gainMult() {
        gain = new Decimal(1)

        let add = new Decimal(0)
        if(hasUpgrade('AltUIP', 55)) add = add.add(1)
            
        if(hasUpgrade(this.layer, 11)) add = add.add(4)
        if(hasUpgrade(this.layer, 12)) add = add.add(5)
        if(hasUpgrade(this.layer, 13)) add = add.add(upgradeEffect(this.layer, 13))
        if(hasUpgrade(this.layer, 14)) add = add.add(100)
        if(hasUpgrade(this.layer, 15)) add = add.add(250)
        if(hasUpgrade(this.layer, 21)) add = add.add(upgradeEffect(this.layer, 21))
        if(hasUpgrade(this.layer, 22)) add = add.add(upgradeEffect(this.layer, 22))
        if(hasUpgrade(this.layer, 23)) add = add.add(upgradeEffect(this.layer, 23))
        if(hasUpgrade(this.layer, 42)) add = add.add(upgradeEffect(this.layer, 42))
        if(hasUpgrade(this.layer, 43)) add = add.add(50e3)
        if(hasUpgrade(this.layer, 44)) add = add.add(1e6)
        if(hasUpgrade(this.layer, 45)) add = add.add(upgradeEffect(this.layer, 45))
        if(hasUpgrade(this.layer, 51)) add = add.add(10e6)
        if(hasUpgrade(this.layer, 52)) add = add.add(upgradeEffect(this.layer, 52))
        if(hasUpgrade(this.layer, 53)) add = add.add(upgradeEffect(this.layer, 53))
        if(hasUpgrade(this.layer, 54)) add = add.add(upgradeEffect(this.layer, 54))

        let mult = new Decimal(1)

        let exp = new Decimal(1)
        
        let raw = new Decimal(0)

        gain = add.times(mult).pow(exp).add(raw)
        
        if(player['MiniSettings'].AltGame) return new Decimal(0)
        return gain.times(100)
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "side",
    layerShown() {return false},
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Have The World as a Friend" },
        },
    },
    tabFormat: [
        ["infobox", 1],
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' FLN' },
        { "color": "#ffffff", "font-size": "24px"}],
        ["display-text",
        function() { return 'You gain +' + format(getResetGain(this.layer).times(0.01)) + ' FLN/s' },
        { "color": "#ffffff", "font-size": "16px"}],
        "blank",
        "blank",
        "upgrades",
    ],
    passiveGeneration() {
        let Gen = 0.01
        return Gen
    },
    upgrades: {
        11: {
            title: "FLN 1",
            description: "+4 FLN Gain",
            cost: new Decimal(5),
        },
        12: {
            title: "FLN 2",
            description: "+5 FLN Gain",
            cost: new Decimal(20),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "FLN 3",
            description: "+[(Log10(FLN + 1) + 1) * 5] FLN Gain",
            effect() {
                return player[this.layer].points.add(1).log10().add(1).times(5)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" FLN Gain"},
            cost: new Decimal(40),
            unlocked() {return hasUpgrade(this.layer, 12)},
        },
        14: {
            title: "FLN 4",
            description: "+100 FLN Gain",
            cost: new Decimal(100),
            unlocked() {return hasUpgrade(this.layer, 13)},
        },
        15: {
            title: "FLN 5",
            description: "+250 FLN Gain",
            cost: new Decimal(1e3),
            unlocked() {return hasUpgrade(this.layer, 14)},
        },
        21: {
            title: "FLN 6",
            description: "+[((Log10(TFirD + 1) + 1) + (Log10(Neg * -1 + 1) + 1) + (Log10($ + 1) + 1) + (Log10(UIP + 1) + 1)) * 25] FLN Gain",
            effect() {
                return player['AltTFirD'].points.add(1).log10().add(1).add(player['AltNeg'].points.add(1).log10().add(1)).add(player['AltCSH'].points.add(1).log10().add(1)).add(player['AltUIP'].points.add(1).log10().add(1)).times(25)
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" FLN Gain"},
            cost: new Decimal(3e3),
            unlocked() {return hasUpgrade(this.layer, 15)},
        },
        22: {
            title: "FLN 7",
            description: "+[25^(TLG^3 - 1)] FLN Gain",
            effect() {
                return new Decimal(25).pow(player['AltTLG'].points.pow(3).add(-1))
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" FLN Gain"},
            cost: new Decimal(15e3),
            unlocked() {return hasUpgrade(this.layer, 21)},
        },
        23: {
            title: "FLN 8",
            description: "+[(1,000)^(TLG^2 - 1)] FLN Gain",
            effect() {
                return new Decimal(1e3).pow(player['AltTLG'].points.pow(2).add(-1))
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" FLN Gain"},
            cost: new Decimal(50e3),
            unlocked() {return hasUpgrade(this.layer, 22)},
        },
        24: {
            title: "FLN 9",
            description: "+[(10,000,000)^(TLG^2 - 1)] UIP Gain",
            effect() {
                return new Decimal(10e6).pow(player['AltTLG'].points.pow(2).add(-1))
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" UIP Gain"},
            cost: new Decimal(150e3),
            unlocked() {return hasUpgrade(this.layer, 23)},
        },
        25: {
            title: "FLN 10",
            description: "+[(100,000,000)^(TLG^2 - 1)] $ Gain",
            effect() {
                return new Decimal(100e6).pow(player['AltTLG'].points.pow(2).add(-1))
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" $ Gain"},
            cost: new Decimal(150e3),
            unlocked() {return hasUpgrade(this.layer, 24)},
        },
        31: {
            title: "FLN 11",
            description: "-[(1e10)^(TLG^2 - 1)] Neg Gain",
            effect() {
                return new Decimal(10e9).pow(player['AltTLG'].points.pow(2).add(-1))
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" Neg Gain"},
            cost: new Decimal(150e3),
            unlocked() {return hasUpgrade(this.layer, 25)},
        },
        32: {
            title: "FLN 12",
            description: "+[(1e15)^(TLG^2 - 1)] TFirD Gain",
            effect() {
                return new Decimal(1e15).pow(player['AltTLG'].points.pow(2).add(-1))
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(150e3),
            unlocked() {return hasUpgrade(this.layer, 31)},
        },
        33: {
            title: "FLN 13",
            description: "+[450^log10(TFirD^0.25 - Neg^0.5 + $^0.5 + UIP^0.75 + FLN)] TFirD Gain",
            effect() {
                return new Decimal(450).pow(player['AltTFirD'].points.pow(0.25).add(player['AltNeg'].points.pow(0.5)).add(player['AltCSH'].points.pow(0.5)).add(player['AltUIP'].points.pow(0.75)).add(player[this.layer].points).log10())
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" TFirD Gain"},
            cost: new Decimal(150e3),
            unlocked() {return hasUpgrade(this.layer, 32)},
        },
        34: {
            title: "FLN 14",
            description: "-[50^log10(TFirD^0.25 - Neg^0.5 + $^0.5 + UIP^0.75 + FLN)] Neg Gain",
            effect() {
                return new Decimal(50).pow(player['AltTFirD'].points.pow(0.25).add(player['AltNeg'].points.pow(0.5)).add(player['AltCSH'].points.pow(0.5)).add(player['AltUIP'].points.pow(0.75)).add(player[this.layer].points).log10())
            },
            effectDisplay() {return "-"+format(upgradeEffect(this.layer, this.id))+" Neg Gain"},
            cost: new Decimal(150e3),
            unlocked() {return hasUpgrade(this.layer, 33)},
        },
        35: {
            title: "FLN 15",
            description: "+[25^log10(TFirD^0.25 - Neg^0.5 + $^0.5 + UIP^0.75 + FLN)] $ Gain",
            effect() {
                return new Decimal(25).pow(player['AltTFirD'].points.pow(0.25).add(player['AltNeg'].points.pow(0.5)).add(player['AltCSH'].points.pow(0.5)).add(player['AltUIP'].points.pow(0.75)).add(player[this.layer].points).log10())
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" $ Gain"},
            cost: new Decimal(150e3),
            unlocked() {return hasUpgrade(this.layer, 34)},
        },
        41: {
            title: "FLN 16",
            description: "+[15^log10(TFirD^0.25 - Neg^0.5 + $^0.5 + UIP^0.75 + FLN)] UIP Gain",
            effect() {
                return new Decimal(15).pow(player['AltTFirD'].points.pow(0.25).add(player['AltNeg'].points.pow(0.5)).add(player['AltCSH'].points.pow(0.5)).add(player['AltUIP'].points.pow(0.75)).add(player[this.layer].points).log10())
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" UIP Gain"},
            cost: new Decimal(150e3),
            unlocked() {return hasUpgrade(this.layer, 35)},
        },
        42: {
            title: "FLN 17",
            description: "+[(pi)^log10(TFirD^0.25 - Neg^0.5 + $^0.5 + UIP^0.75 + FLN)] FLN Gain",
            effect() {
                return new Decimal(3.14159).pow(player['AltTFirD'].points.pow(0.25).add(player['AltNeg'].points.pow(0.5)).add(player['AltCSH'].points.pow(0.5)).add(player['AltUIP'].points.pow(0.75)).add(player[this.layer].points).log10())
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" FLN Gain"},
            cost: new Decimal(150e3),
            unlocked() {return hasUpgrade(this.layer, 41)},
        },
        43: {
            title: "FLN 18",
            description: "+50,000 FLN Gain",
            cost: new Decimal(500e3),
            unlocked() {return hasUpgrade(this.layer, 42)},
        },
        44: {
            title: "FLN 19",
            description: "+1,000,000 FLN Gain",
            cost: new Decimal(1e6),
            unlocked() {return hasUpgrade(this.layer, 43)},
        },
        45: {
            title: "FLN 20",
            description: "+[5^log10(TFirD^0.25 - Neg^0.5 + $^0.5 + UIP^0.75 + FLN)] FLN Gain",
            effect() {
                return new Decimal(5).pow(player['AltTFirD'].points.pow(0.25).add(player['AltNeg'].points.pow(0.5)).add(player['AltCSH'].points.pow(0.5)).add(player['AltUIP'].points.pow(0.75)).add(player[this.layer].points).log10())
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" FLN Gain"},
            cost: new Decimal(5e6),
            unlocked() {return hasUpgrade(this.layer, 44)},
        },
        51: {
            title: "FLN 21",
            description: "+1e25 TFirD Gain, -1e16 Neg Gain, +1e13 $ Gain, +1e11 UIP Gain, And +10,000,000 FLN Gain",
            cost: new Decimal(10e6),
            unlocked() {return hasUpgrade(this.layer, 45)},
        },
        52: {
            title: "FLN 22",
            description: "+[(2pi)^log10(TFirD^0.25 - Neg^0.5 + $^0.5 + UIP^0.75 + FLN)] FLN Gain",
            effect() {
                return new Decimal(6.28318).pow(player['AltTFirD'].points.pow(0.25).add(player['AltNeg'].points.pow(0.5)).add(player['AltCSH'].points.pow(0.5)).add(player['AltUIP'].points.pow(0.75)).add(player[this.layer].points).log10())
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" FLN Gain"},
            cost: new Decimal(50e6),
            unlocked() {return hasUpgrade(this.layer, 51)},
        },
        53: {
            title: "FLN 23",
            description: "+0.025 TLG",
            cost: new Decimal(500e6),
            unlocked() {return hasUpgrade(this.layer, 52)},
        },
        54: {
            title: "FLN 24",
            description: "+[500^(TLG^3 - 1)] FLN Gain",
            effect() {
                return new Decimal(500).pow(player['AltTLG'].points.pow(3).add(-1))
            },
            effectDisplay() {return "+"+format(upgradeEffect(this.layer, this.id))+" FLN Gain"},
            cost: new Decimal(500e6), // 8,334,159,362
            unlocked() {return hasUpgrade(this.layer, 53)},
        },
        55: {
            title: "FLN 25",
            description: "The End (Cost Is Curent Population as of Nov 26)",
            cost: new Decimal(8.334e9), // 8,334,159,362
            unlocked() {return hasUpgrade(this.layer, 54)},
        },
    },
})
