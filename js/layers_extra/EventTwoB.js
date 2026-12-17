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
        function() { if(player["PTNew"].start) return 'You have <h3>' + format(player["PTNew"].points) + '</h3> Pratice Time' },
        { "color": "#ffffff", "font-size": "24px" }],
        ["display-text",
        function() { if(player["PTNew"].start) return '(' + format(getResetGain("PTNew").times(1/100)) + '/sec)' },
        { "color": "#ffffff", "font-size": "16px" }],
        ["tree", {0: {0: "PTNew"}}],
        ["tree", {0: {0: "CD1New"}, 1: {1: "CD2New", 2: "CD3New"}, 2: {1: "CD4New", 2: "CD5New", 3: "CD6New"}}],
        ["display-text",
        function() { 
            if(player["PTNew"].points.lt(5e3)) return 'Day 1 ENDGAME: 5,000 Pratice Time'
            if(player["PTNew"].points.lt(1e27)) return 'Day 2 ENDGAME: 1e27 Pratice Time'
            if(player["PTNew"].points.lt(1e33)) return 'Day 3 ENDGAME: 1e33 Pratice Time'
            if(player["PTNew"].points.lt(1e75)) return 'Day 4 ENDGAME: 1e75 Pratice Time'
            if(player["PTNew"].points.lt(1e100)) return 'Day 5 ENDGAME: 1e100 Pratice Time'
            if(player["PTNew"].points.lt(1e125)) return 'Day 6 ENDGAME: 1e125 Pratice Time'
            return 'Congratulations! You have reached the end and beaten this Update, but for now...'
        },
        { "color": "#ededed", "font-size": "24px" }],
    ],
    previousTab: "tree-tab",
    leftTab: true,
})

addLayer("PTNew", {
    name: "Pratice Time",
    symbol: "S",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        start: false,
    }},
    color: "#ededed",
    requires: new Decimal(0),
    resource: "Pratice Time",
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
            
        if(hasUpgrade("CD1New", 1011)) mult = mult.times(2.22)
        if(hasUpgrade("CD1New", 1021)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 1022)) mult = mult.times(3)
        if(hasUpgrade("CD1New", 1031)) mult = mult.times(upgradeEffect('CD1New', 1031))
        if(hasUpgrade("CD1New", 1033)) mult = mult.times(upgradeEffect('CD1New', 1033))
        if(hasUpgrade("CD1New", 1051)) mult = mult.times(11.1)
        if(hasUpgrade("CD1New", 1053)) mult = mult.times(11.1)
        if(hasUpgrade("CD1New", 1054)) mult = mult.times(7.89)
        if(hasUpgrade("CD1New", 1055)) mult = mult.times(9.99)
        if(hasUpgrade("CD1New", 1061)) mult = mult.times(1.1)
        if(hasUpgrade("CD1New", 1062)) mult = mult.times(1.33)
        if(hasUpgrade("CD1New", 1063)) mult = mult.times(1.5)
        if(hasUpgrade("CD1New", 1064)) mult = mult.times(1.99)
        if(hasUpgrade("CD1New", 1065)) mult = mult.times(2.001)
        if(hasUpgrade("CD1New", 1066)) mult = mult.times(2.209)
        if(hasUpgrade("CD1New", 1081)) mult = mult.times(11)
        if(hasUpgrade("CD1New", 1082)) mult = mult.times(11)
            
        if(hasUpgrade("CD1New", 2011)) mult = mult.times(1.5)
        if(hasUpgrade("CD1New", 2021)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 2022)) mult = mult.times(1.1)
        if(hasUpgrade("CD1New", 2031)) mult = mult.times(upgradeEffect("CD1New", 2031))
        if(hasUpgrade("CD1New", 2033)) mult = mult.times(upgradeEffect("CD1New", 2033))
        if(hasUpgrade("CD1New", 2041)) mult = mult.times(10)
            
        if(hasUpgrade("CD1New", 3011)) mult = mult.times(1.25)
        if(hasUpgrade("CD1New", 3021)) mult = mult.times(1.5)
        if(hasUpgrade("CD1New", 3022)) mult = mult.times(1.75)
        if(hasUpgrade("CD1New", 3031)) mult = mult.times(2)

        if(hasUpgrade("CD1New", 4011)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 4021)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 4022)) mult = mult.times(1.5)
            
        if(hasUpgrade("CD1New", 5011)) mult = mult.times(upgradeEffect('CD1New', 5011))
            
        if(hasMilestone("CD2New", 0) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(5)
        if(hasMilestone("CD2New", 1) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(1.5)
        if(hasMilestone("CD2New", 2) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(2)
        if(hasMilestone("CD2New", 4) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(2)
        if(hasMilestone("CD2New", 8) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(3)

        if(hasChallenge("CD3New", 21)) mult = mult.times(1e3)

        if(getBuyableAmount("CD4New", 11).gte(1) && !(inChallenge("CD6New", 31))) mult = mult.times(buyableEffect("CD4New", 11))
            
        if(hasChallenge("CD3New", 33)) mult = mult.times(1e3)

        // Exp
        let Exp = new Decimal(1)

        if(hasChallenge("CD3New", 33)) Exp = Exp.times(1.05)

        if(inChallenge("CD3New", 11) || inChallenge("CD3New", 22) || inChallenge("CD6New", 11) || inChallenge("CD6New", 21) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 33)) Exp = Exp.times(0.5)
        if(inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33)) Exp = Exp.times(0.5)
        if(inChallenge("CD6New", 32)) Exp = Exp.times(0.5)
        if(inChallenge("CD6New", 33)) Exp = Exp.times(0.5)
        if(inChallenge("CD6New", 33)) Exp = Exp.times(0.5)
        if(inChallenge("CD6New", 33)) Exp = Exp.times(0.5)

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
    branches: ["CD1New"],
    passiveGeneration() {
        let Gen = new Decimal(0.01)

        return Gen
    },
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Pratice Time' },
        { "color": "#ffffff", "font-size": "24px" }],
        "blank",
        ["display-text",
        function() { return '+' + format(getResetGain(this.layer).times(0.01)) + ' Pratice Time/s' },
        { "color": "#ffffff", "font-size": "16px" }],
        "blank",
        "blank",
        "clickables",
    ],
    clickables: {
        11: {
            title() {return "Start Christmas Event"},
            display() {return "start Gaining Pratice Time and Unlock the First layer"},
            canClick() {return true},
            onClick() {
                player[this.layer].start = !player[this.layer].start
            },
            unlocked() {return !player[this.layer].start},
        },
    },
})

addLayer("CD1New", {
    name: "Partridges in a pear tree",
    symbol: "CD1",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#e5ff00",
    requires: new Decimal(10),
    resource: "Partridges in a pear tree",
    baseResource: "Pratice Time",
    baseAmount() {return player['PTNew'].points},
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
            
        if(hasUpgrade("CD1New", 1021)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 1022)) mult = mult.times(3)
        if(hasUpgrade("CD1New", 1032)) mult = mult.times(upgradeEffect('CD1New', 1032))
        if(hasUpgrade("CD1New", 1033)) mult = mult.times(upgradeEffect('CD1New', 1033))
        if(hasUpgrade("CD1New", 1052)) mult = mult.times(11.1)
        if(hasUpgrade("CD1New", 1053)) mult = mult.times(11.1)
        if(hasUpgrade("CD1New", 1054)) mult = mult.times(7.89)
        if(hasUpgrade("CD1New", 1055)) mult = mult.times(10)
        if(hasUpgrade("CD1New", 1061)) mult = mult.times(1.1)
        if(hasUpgrade("CD1New", 1062)) mult = mult.times(1.33)
        if(hasUpgrade("CD1New", 1063)) mult = mult.times(1.5)
        if(hasUpgrade("CD1New", 1064)) mult = mult.times(1.99)
        if(hasUpgrade("CD1New", 1065)) mult = mult.times(2.001)
        if(hasUpgrade("CD1New", 1066)) mult = mult.times(2.209)
        if(hasUpgrade("CD1New", 1081)) mult = mult.times(11)
        if(hasUpgrade("CD1New", 1082)) mult = mult.times(11)
            
        if(hasUpgrade("CD1New", 2032)) mult = mult.times(upgradeEffect("CD1New", 2032))
        if(hasUpgrade("CD1New", 2033)) mult = mult.times(upgradeEffect("CD1New", 2033))
        if(hasUpgrade("CD1New", 2041)) mult = mult.times(10)
            
        if(hasUpgrade("CD1New", 3011)) mult = mult.times(1.25)
        if(hasUpgrade("CD1New", 3021)) mult = mult.times(1.5)
        if(hasUpgrade("CD1New", 3022)) mult = mult.times(1.75)
        if(hasUpgrade("CD1New", 3031)) mult = mult.times(2)
            
        if(hasUpgrade("CD1New", 5031)) mult = mult.times(upgradeEffect('CD1New', 5031))
            
        if(hasMilestone("CD2New", 1) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(1.5)
        if(hasMilestone("CD2New", 2) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(1.5)
        if(hasMilestone("CD2New", 4) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(4)
        if(hasMilestone("CD2New", 6) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(1.1)
        if(hasMilestone("CD2New", 8) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(3)
        if(hasMilestone("CD2New", 10) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(5)
        if(hasMilestone("CD2New", 14) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(3)
        if(hasMilestone("CD2New", 16) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(2.1)

        if(hasChallenge("CD3New", 21)) mult = mult.times(1e3)

        if(!(inChallenge("CD6New", 31))) mult = mult.times(buyableEffect("CD4New", 22))

        if(hasMilestone("CD5New", 4)) mult = mult.times(10)

        if(hasChallenge("CD6New", 11)) mult = mult.times(1e3)
            
        if(hasChallenge("CD3New", 33)) mult = mult.times(1e3)

        // Exp
        let Exp = new Decimal(1)

        if(inChallenge("CD3New", 11) || inChallenge("CD3New", 22) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33)) Exp = Exp.times(0.5)
        if(inChallenge("CD3New", 31) || inChallenge("CD3New", 32)) Exp = Exp.times(0.25)
        if(inChallenge("CD3New", 33)) Exp = Exp.times(0.1)
            
        if(inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33)) Exp = Exp.times(0.5)
        if(inChallenge("CD6New", 33)) Exp = Exp.times(0.5)
        if(inChallenge("CD6New", 33)) Exp = Exp.times(0.5)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player["PTNew"].start},
    branches: ["CD2New", "CD3New", "CD4New", "CD5New", "CD6New"],
    passiveGeneration() {
        let Gen = new Decimal(0)
        
        if(hasMilestone("CD2New", 6) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) Gen = Gen.add(0.01)
        if(hasMilestone("CD2New", 8) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) Gen = Gen.add(0.04)
        if(hasMilestone("CD5New", 0)) Gen = Gen.add(0.20)
        if(hasMilestone("CD5New", 4)) Gen = Gen.add(0.25)
        if(hasMilestone("CD5New", 5)) Gen = Gen.add(0.5)

        if(Gen.gt(0) && !(inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) return Gen
    },
    resetsNothing: true,
    onPrestige(gain) {
        let masterKeep = ["blank"]

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }
        
        layerDataReset('PTNew', PTKeep)
    },
    infoboxes: {
        1: {
            title: "Your First Verse",
            body() { return "You Look at the Time and Realise you need to learn the Twelve Days of Christmas before Dec. 25th so you start Praticing." },
        },
        2: {
            title: "Your Second Verse",
            body() { return "You Realise That All Verses Contain the Previous Verse." },
        },
        3: {
            title: "Your Third Verse",
            body() { return "You Contune Trying." },
        },
        4: {
            title: "Your Fourth Verse",
            body() { return "You Feal like it's Repetitive." },
        },
        5: {
            title: "Your Fifth Verse",
            body() { return "You Still Get through it though." },
        },
        6: {
            title: "Your Sixth Verse",
            body() { return "You Are Doing Well." },
        },
    },
    tabFormat: {
        "Upgrade Tree": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' '+ layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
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
                "blank",
                "blank",
            ],
        },
        "Another Upgrade Tree": {
            content: [
                ["infobox", 2],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' '+ layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 1011}, 2: {1: 1021, 2: 1022}, 3: {1: 1031, 2: 1032, 3: 1033}, 4: {1: 1041, 2: 1042, 3: 1043, 4: 1044}, 5: {1: 1051, 2: 1052, 3: 1053, 4: 1054, 5: 1055}, 6: {1: 1061, 2: 1062, 3: 1063, 4: 1064, 5: 1065, 6: 1066}, 7: {1: 1071, 2: 1072}, 8: {1: 1081, 2: 1082}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasMilestone("CD2New", 3)},
        },
        "Third Upgrade Tree": {
            content: [
                ["infobox", 3],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' '+ layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 2011}, 2: {1: 2021, 2: 2022}, 3: {1: 2031, 2: 2032, 3: 2033}, 4: {1: 2041}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasChallenge("CD3New", 11)},
        },
        "Fourth Upgrade Tree": {
            content: [
                ["infobox", 4],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' '+ layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 3011}, 2: {1: 3021, 2: 3022}, 3: {1: 3031}}],
                "blank",
                "blank",
            ],
            unlocked() {return getBuyableAmount("CD4New", 31).gte(4)},
        },
        "Fifth Upgrade Tree": {
            content: [
                ["infobox", 5],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' '+ layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 4011}, 2: {1: 4021, 2: 4022}, 3: {1: 4031, 2: 4032, 3: 4033}, 4: {1: 4041, 2: 4042, 3: 4043, 4: 4044}, 5: {1: 4051}, 6: {1: 4061}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasMilestone("CD5New", 0)},
        },
        "Sixth Upgrade Tree": {
            content: [
                ["infobox", 6],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' '+ layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 5011}, 2: {1: 5021, 2: 5022}, 3: {1: 5031}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasChallenge("CD6New", 11)},
        },
    },
    upgrades: {
        11: {
            title: "Simple Boost I #1",
            description() {
                return "x2 Pratice Time Gain"
            },
            cost: new Decimal(1),
            branches: [21],
        },
        21: {
            title: "Simple Boost II #2",
            description() {
                if(hasUpgrade(this.layer, 11)) return "x2 Pratice Time Gain again"
                return "Locked"
            },
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [22],
        },
        22: {
            title: "Simple Boost III #3",
            description() {
                if(hasUpgrade(this.layer, 21)) return "x1.5 Pratice Time Gain"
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
                if(hasUpgrade(this.layer, 22)) return "x1.61 Pratice Time Gain"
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
                if(hasUpgrade(this.layer, 31)) return "x2.79 Pratice Time Gain"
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
                if(hasUpgrade(this.layer, 32)) return "x3.14 Pratice Time Gain"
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
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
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
                if(hasUpgrade(this.layer, 44)) return "CD1 Boosts Pratice Time Gain"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(2)

                let effect = player[this.layer].points.add(1).log(LogA).add(1)

                if(hasUpgrade(this.layer, 1042)) effect = effect.times(upgradeEffect(this.layer, 1042))

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 44)) return "x" + format(this.effect()) + " Pratice Time Gain"
                return ""
            },
            cost: new Decimal(500),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [61],
        },
        61: {
            title() {
                if(hasUpgrade(this.layer, 43)) return "Non-Static Boost II #12"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 51)) return "Pratice Time Boosts CD1 Gain"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(10)

                let effect = player["PTNew"].points.add(1).log(LogA).add(1)

                if(hasUpgrade(this.layer, 1042)) effect = effect.times(upgradeEffect(this.layer, 1042))

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 44)) return "x" + format(this.effect()) + " CD1 Gain"
                return ""
            },
            cost: new Decimal(1e3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [61],
        },
        1011: {
            title: "Simple Boost IV #A1",
            description() {
                return "x2.22 Pratice Time Gain"
            },
            cost: new Decimal(200e3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1021],
        },
        1021: {
            title: "Mixed Boost I #A2",
            description() {
                if(hasUpgrade(this.layer, 1011)) return "x2 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(200e3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1022],
        },
        1022: {
            title: "Mixed Boost II #A3",
            description() {
                if(hasUpgrade(this.layer, 1021)) return "x4 Pratice Time Gain and x3 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(500e3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1031],
        },
        1031: {
            title() {
                if(hasUpgrade(this.layer, 1011)) return "Non-static Boost III #A4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1022)) return "CD2 Boosts Pratice Time Gain"
                return "Locked"
            },
            effect() {
                let Base = new Decimal(3)

                let effect = new Decimal(Base).pow(player["CD2New"].points)

                if(hasUpgrade(this.layer, 1041)) effect = effect.times(upgradeEffect(this.layer, 1041))

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1022)) return "x" + format(this.effect()) + " Pratice Time Gain"
                return ""
            },
            cost: new Decimal(10e6),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1032],
        },
        1032: {
            title() {
                if(hasUpgrade(this.layer, 1021)) return "Non-static Boost IV #A5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1031)) return "CD2 Boosts CD1 Gain"
                return "Locked"
            },
            effect() {
                let Base = new Decimal(1.5)

                let effect = new Decimal(Base).pow(player["CD2New"].points)

                if(hasUpgrade(this.layer, 1041)) effect = effect.times(upgradeEffect(this.layer, 1041))

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1031)) return "x" + format(this.effect()) + " CD1 Gain"
                return ""
            },
            cost: new Decimal(1e9),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1033],
        },
        1033: {
            title() {
                if(hasUpgrade(this.layer, 1022)) return "Non-static Boost V #A6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1032)) return "Pratice Time And CD1 Boost Eachother"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(5)

                let effect = player["PTNew"].points.add(player["CD1New"].points).add(1).log(LogA).add(1)

                if(hasUpgrade(this.layer, 1041)) effect = effect.times(upgradeEffect(this.layer, 1041))

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1032)) return "x" + format(this.effect()) + " Pratice Time and CD1 Gains"
                return ""
            },
            cost: new Decimal(25e9),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1041],
        },
        1041: {
            title() {
                if(hasUpgrade(this.layer, 1031)) return "Silly Boost I #A7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1033)) return "CD2 Boosts CD1 Upgrades #A4's, #A5's, and #A6's Boost"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(5)

                let effect = player["CD2New"].points.add(1)

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1033)) return "x" + format(this.effect()) + " CD1 Upgrades #A4's, #A5's, and #A6's Boosts"
                return ""
            },
            cost: new Decimal(10e12),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1042],
        },
        1042: {
            title() {
                if(hasUpgrade(this.layer, 1032)) return "Silly Boost II #A8"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1041)) return "CD1 Boosts CD1 #11's and #12's Boost"
                return "Locked"
            },
            effect() {
                let ExpA = new Decimal(0.5)
                
                let LogA = new Decimal(10)

                let effect = player["CD1New"].points.pow(ExpA).add(1).log(LogA).add(1)

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1041)) return "x" + format(this.effect()) + " CD1 Upgrades #11's and #12's Boosts"
                return ""
            },
            cost: new Decimal(10e12),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1043],
        },
        1043: {
            title() {
                if(hasUpgrade(this.layer, 1033)) return "Silly Boost III #A9"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1042)) return "Boosts Next Upgrade's Boost By 2"
                return "Locked"
            },
            effect() {
                let effect = new Decimal(2)

                if(hasUpgrade(this.layer, 1044)) effect = effect.times(upgradeEffect(this.layer, 1044))
                if(hasUpgrade(this.layer, 1072)) effect = effect.times(upgradeEffect(this.layer, 1072))
                if(hasUpgrade(this.layer, 5021)) effect = effect.times(upgradeEffect(this.layer, 5021))

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1042)) return "x" + format(this.effect()) + " CD1 Upgrades #A10's Boost"
                return ""
            },
            cost: new Decimal(10e18),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1044],
        },
        1044: {
            title() {
                if(hasUpgrade(this.layer, 1041)) return "Silly Boost IV #A10"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1043)) return "Boosts Previous Upgrade's Boost By 1.1"
                return "Locked"
            },
            effect() {
                let effect = new Decimal(1.1)

                if(hasUpgrade(this.layer, 1043)) effect = effect.times(upgradeEffect(this.layer, 1043))
                if(hasUpgrade(this.layer, 1071)) effect = effect.times(upgradeEffect(this.layer, 1071))
                if(hasUpgrade(this.layer, 5022)) effect = effect.times(upgradeEffect(this.layer, 5022))

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1043)) return "x" + format(this.effect()) + " CD1 Upgrades #A9's Boost"
                return ""
            },
            cost: new Decimal(10e18),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1051],
        },
        1051: {
            title() {
                if(hasUpgrade(this.layer, 1042)) return "Big Boost I #A11"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1044)) return "x11.1 Pratice Time Gain"
                return "Locked"
            },
            cost: new Decimal(10e18),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1052],
        },
        1052: {
            title() {
                if(hasUpgrade(this.layer, 1043)) return "Big Boost II #A12"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1051)) return "x11.1 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(100e18),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1053],
        },
        1053: {
            title() {
                if(hasUpgrade(this.layer, 1044)) return "Big Boost III #A13"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1052)) return "x11.1 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(50e21),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1054],
        },
        1054: {
            title() {
                if(hasUpgrade(this.layer, 1051)) return "Big Boost IV #A14"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1053)) return "x7.89 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(2e24),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1055],
        },
        1055: {
            title() {
                if(hasUpgrade(this.layer, 1052)) return "Big Boost V #A15"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1054)) return "x10 CD1 Gain and x9.99 Pratice Time"
                return "Locked"
            },
            cost: new Decimal(100e24),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1061],
        },
        1061: {
            title() {
                if(hasUpgrade(this.layer, 1053)) return "Slow Progression I #A16"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1055)) return "x1.1 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(5e27),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1062],
        },
        1062: {
            title() {
                if(hasUpgrade(this.layer, 1054)) return "Slow Progression II #A17"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1061)) return "x1.33 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(10e27),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1063],
        },
        1063: {
            title() {
                if(hasUpgrade(this.layer, 1055)) return "Slow Progression III #A18"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1062)) return "x1.5 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(20e27),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1064],
        },
        1064: {
            title() {
                if(hasUpgrade(this.layer, 1061)) return "Slow Progression IV #A19"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1063)) return "x1.99 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(50e27),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1065],
        },
        1065: {
            title() {
                if(hasUpgrade(this.layer, 1062)) return "Slow Progression V #A20"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1064)) return "x2.001 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(200e27),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1066],
        },
        1066: {
            title() {
                if(hasUpgrade(this.layer, 1063)) return "Slow Progression VI #A21"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1065)) return "x2.209 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(1e30),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1071],
        },
        1071: {
            title() {
                if(hasUpgrade(this.layer, 1064)) return "Silly Boost V #A22"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1066)) return "CD1 Upgrade #A10's Boost Boosts Itself at a Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(5)

                let effect = new Decimal(upgradeEffect(this.layer, 1044)).add(1).log(LogA).add(1)
                
                if(hasUpgrade(this.layer, 5021)) effect = effect.times(upgradeEffect(this.layer, 5021))

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1066)) return "x" + format(this.effect()) + " CD1 #A10's Boost"
                return ""
            },
            cost: new Decimal(2e30),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1072],
        },
        1072: {
            title() {
                if(hasUpgrade(this.layer, 1065)) return "Silly Boost VI #A23"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1071)) return "CD1 Upgrade #A9's Boost Boosts Itself at a Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(5)

                let effect = new Decimal(upgradeEffect(this.layer, 1043)).add(1).log(LogA).add(1)
                
                if(hasUpgrade(this.layer, 5022)) effect = effect.times(upgradeEffect(this.layer, 5022))

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1071)) return "x" + format(this.effect()) + " CD1 #A9's Boost"
                return ""
            },
            cost: new Decimal(2e30),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1081],
        },
        1081: {
            title() {
                if(hasUpgrade(this.layer, 1066)) return "Big Boost VI #A24"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1072)) return "x11 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(2e30),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1082],
        },
        1082: {
            title() {
                if(hasUpgrade(this.layer, 1071)) return "Big Boost VII #A25"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1081)) return "x11 Pratice Time and CD1 Gains again"
                return "Locked"
            },
            cost: new Decimal(300e30),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD2New", 3)},
            branches: [1082],
        },
        2011: {
            title: "Begining Boost I #B1",
            description() {
                return "x1.5 Pratice Time Gain"
            },
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasChallenge("CD3New", 11)},
            branches: [2021],
        },
        2021: {
            title: "Begining Boost II #B2",
            description() {
                if(hasUpgrade(this.layer, 2011)) return "x2 Pratice Time Gain"
                return "Locked"
            },
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasChallenge("CD3New", 11)},
            branches: [2022],
        },
        2022: {
            title: "Begining Boost III #B3",
            description() {
                if(hasUpgrade(this.layer, 2021)) return "x1.1 Pratice Time Gain"
                return "Locked"
            },
            cost: new Decimal(2),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasChallenge("CD3New", 11)},
            branches: [2031],
        },
        2031: {
            title() {
                if(hasUpgrade(this.layer, 2011)) return "Changing Boost I #B4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 2022)) return "CD1 Boosts Pratice Time Gain"
                return "Locked"
            },
            effect() {
                let Exp = new Decimal(0.1)

                let effect = player[this.layer].points.pow(Exp).add(1)

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 2022)) return "x" + format(this.effect()) + " Pratice Time Gain"
                return ""
            },
            cost: new Decimal(2),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasChallenge("CD3New", 11)},
            branches: [2032],
        },
        2032: {
            title() {
                if(hasUpgrade(this.layer, 2021)) return "Changing Boost II #B5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 2031)) return "Pratice Time Boosts CD1 Gain"
                return "Locked"
            },
            effect() {
                let Exp = new Decimal(0.1)

                let effect = player["PTNew"].points.pow(Exp).add(1)

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 2031)) return "x" + format(this.effect()) + " CD1 Gain"
                return ""
            },
            cost: new Decimal(5),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasChallenge("CD3New", 11)},
            branches: [2033],
        },
        2033: {
            title() {
                if(hasUpgrade(this.layer, 2022)) return "Changing Boost III #B6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 2032)) return "Pratice Time And CD1 Boost Eachother"
                return "Locked"
            },
            effect() {
                let Exp = new Decimal(0.1)

                let effect = player["PTNew"].points.add(player["CD1New"].points).pow(Exp).add(1)

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 2032)) return "x" + format(this.effect()) + " Pratice Time and CD1 Gains"
                return ""
            },
            cost: new Decimal(10),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasChallenge("CD3New", 11)},
            branches: [2041],
        },
        2041: {
            title() {
                if(hasUpgrade(this.layer, 2031)) return "Mega Boost I #B7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 2033)) return "x10 Practice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(25),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasChallenge("CD3New", 11)},
            branches: [2041],
        },
        3011: {
            title: "Small Boost I #C1",
            description() {
                return "x1.25 Pratice Time and CD1 Gains"
            },
            cost: new Decimal(1e70),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && getBuyableAmount("CD4New", 31).gte(4)},
            branches: [3021],
        },
        3021: {
            title: "Small Boost II #C2",
            description() {
                if(hasUpgrade(this.layer, 3011)) return "x1.5 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(1e70),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && getBuyableAmount("CD4New", 31).gte(4)},
            branches: [3022],
        },
        3022: {
            title: "Small Boost III #C3",
            description() {
                if(hasUpgrade(this.layer, 3021)) return "x1.75 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(2),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && getBuyableAmount("CD4New", 31).gte(4)},
            branches: [3031],
        },
        3031: {
            title() {
                if(hasUpgrade(this.layer, 3021)) return "Small Boost IV #C4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 3022)) return "x2 Practice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(25),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && getBuyableAmount("CD4New", 31).gte(4)},
            branches: [3031],
        },
        4011: {
            title: "Simple Boost IV #D1",
            description() {
                return "x2 Pratice Time Gain"
            },
            cost: new Decimal(1e98),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD5New", 0)},
            branches: [4021],
        },
        4021: {
            title: "Simple Boost V #D2",
            description() {
                if(hasUpgrade(this.layer, 4011)) return "x2 Pratice Time Gain again"
                return "Locked"
            },
            cost: new Decimal(1e99),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD5New", 0)},
            branches: [4022],
        },
        4022: {
            title: "Simple Boost VI #D3",
            description() {
                if(hasUpgrade(this.layer, 4021)) return "x1.5 Pratice Time Gain"
                return "Locked"
            },
            cost: new Decimal(1e100),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD5New", 0)},
            branches: [4031],
        },
        4031: {
            title() {
                if(hasUpgrade(this.layer, 4011)) return "Rational Boost IV #D4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4022)) return "x1.61 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(1e101),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD5New", 0)},
            branches: [4032],
        },
        4032: {
            title() {
                if(hasUpgrade(this.layer, 4021)) return "Rational Boost V #D5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4031)) return "x2.79 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(1e101),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD5New", 0)},
            branches: [4033],
        },
        4033: {
            title() {
                if(hasUpgrade(this.layer, 4022)) return "Rational Boost VI #D6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4032)) return "x3.14 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(1e102),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD5New", 0)},
            branches: [4041],
        },
        4041: {
            title() {
                if(hasUpgrade(this.layer, 4031)) return "Layer Boost I #D7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4033)) return "x2 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal(1e102),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD5New", 0)},
            branches: [4042],
        },
        4042: {
            title() {
                if(hasUpgrade(this.layer, 4032)) return "Layer Boost VI #D8"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4041)) return "x3.14 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal(1e103),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD5New", 0)},
            branches: [4043],
        },
        4043: {
            title() {
                if(hasUpgrade(this.layer, 4033)) return "Layer Boost VII #D9"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4042)) return "x2.79 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal(1e105),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD5New", 0)},
            branches: [4044],
        },
        4044: {
            title() {
                if(hasUpgrade(this.layer, 4041)) return "Layer Boost VIII #D10"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4043)) return "x1.61 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal(1e108),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD5New", 0)},
            branches: [4051],
        },
        4051: {
            title() {
                if(hasUpgrade(this.layer, 4042)) return "Non-Static Boost VI #D11"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4044)) return "CD1 Boosts CD4 Gain"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(20)

                let ExpA = new Decimal(0.5)

                let effect = player[this.layer].points.add(1).log(LogA).add(1).pow(ExpA)

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 4044)) return "x" + format(this.effect()) + " CD4 Gain"
                return ""
            },
            cost: new Decimal(1e113),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD5New", 0)},
            branches: [4061],
        },
        4061: {
            title() {
                if(hasUpgrade(this.layer, 4043)) return "Non-Static Boost VII #D12"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4051)) return "Pratice Time Boosts CD4 Gain"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(100)

                let ExpA = new Decimal(0.5)

                let effect = player["PTNew"].points.add(1).log(LogA).add(1).pow(ExpA)

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 4044)) return "x" + format(this.effect()) + " CD4 Gain"
                return ""
            },
            cost: new Decimal(1e118),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD5New", 0)},
            branches: [4061],
        },
        5011: {
            title: "Non-Static Boost VIII #E1",
            description() {
                return "CD4 Boosts Practice Time Gain"
            },
            effect() {
                let LogA = new Decimal(10)

                let effect = player["CD4New"].points.add(1).log(LogA).add(1)

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                return "x" + format(this.effect()) + " Practice Time Gain"
            },
            cost: new Decimal(1e138),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasChallenge("CD6New", 11)},
            branches: [5021],
        },
        5021: {
            title: "Silly Boost VII #E2",
            description() {
                if(hasUpgrade(this.layer, 5011)) return "CD1 Upgrade #A9's Boost Boosts Itself and Upgrade #A22's Boost at a Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(5)
                
                let ExpA = new Decimal(0.5)

                let effect = new Decimal(upgradeEffect(this.layer, 1043)).add(1).log(LogA).add(1).pow(ExpA)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 5011)) return "x" + format(this.effect()) + " Practice Time Gain"
                return ""
            },
            cost: new Decimal(1e138),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasChallenge("CD6New", 11)},
            branches: [5022],
        },
        5022: {
            title: "Silly Boost VIII #E3",
            description() {
                if(hasUpgrade(this.layer, 5021)) return "CD1 Upgrade #A10's Boost Boosts Itself and Upgrade #A23's Boost at a Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(5)
                
                let ExpA = new Decimal(0.5)

                let effect = new Decimal(upgradeEffect(this.layer, 1044)).add(1).log(LogA).add(1).pow(ExpA)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 5021)) return "x" + format(this.effect()) + " CD1 Upgrade #A10's and Upgrade #A23's Boosts"
                return ""
            },
            cost: new Decimal(1e138),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasChallenge("CD6New", 11)},
            branches: [5031],
        },
        5031: {
            title() {
                if(hasUpgrade(this.layer, 5011)) return "Non-Static Boost IX #E4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 5022)) return "CD4 Boosts CD1 Gain"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(10)

                let effect = player["CD4New"].points.add(1).log(LogA).add(1)

                let effectPow = new Decimal(1)

                effect = effect.times(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 5022)) return "x" + format(this.effect()) + " CD1 Gain"
                return ""
            },
            cost: new Decimal(1e138),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasChallenge("CD6New", 11)},
            branches: [5031],
        },
    },
    automate() {
        if((hasMilestone("CD2New", 12) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) || getBuyableAmount("CD4New", 11).gte(4)) {
            buyUpgrade(this.layer, 11)
            buyUpgrade(this.layer, 21)
            buyUpgrade(this.layer, 22)
            buyUpgrade(this.layer, 31)
            buyUpgrade(this.layer, 32)
            buyUpgrade(this.layer, 33)
            buyUpgrade(this.layer, 41)
            buyUpgrade(this.layer, 42)
            buyUpgrade(this.layer, 43)
            buyUpgrade(this.layer, 44)
            buyUpgrade(this.layer, 51)
            buyUpgrade(this.layer, 61)
        }
        if(getBuyableAmount("CD4New", 11).gte(8)) {
            buyUpgrade(this.layer, 1011)
            buyUpgrade(this.layer, 1021)
            buyUpgrade(this.layer, 1022)
            buyUpgrade(this.layer, 1031)
            buyUpgrade(this.layer, 1032)
            buyUpgrade(this.layer, 1033)
            buyUpgrade(this.layer, 1041)
            buyUpgrade(this.layer, 1042)
            buyUpgrade(this.layer, 1043)
            buyUpgrade(this.layer, 1044)
            buyUpgrade(this.layer, 1051)
            buyUpgrade(this.layer, 1052)
            buyUpgrade(this.layer, 1053)
            buyUpgrade(this.layer, 1054)
            buyUpgrade(this.layer, 1055)
            buyUpgrade(this.layer, 1061)
            buyUpgrade(this.layer, 1062)
            buyUpgrade(this.layer, 1063)
            buyUpgrade(this.layer, 1064)
            buyUpgrade(this.layer, 1065)
            buyUpgrade(this.layer, 1066)
            buyUpgrade(this.layer, 1071)
            buyUpgrade(this.layer, 1072)
            buyUpgrade(this.layer, 1081)
            buyUpgrade(this.layer, 1082)
        }
        if(hasMilestone("CD5New", 0)) {
            buyUpgrade(this.layer, 2011)
            buyUpgrade(this.layer, 2021)
            buyUpgrade(this.layer, 2022)
            buyUpgrade(this.layer, 2031)
            buyUpgrade(this.layer, 2032)
            buyUpgrade(this.layer, 2033)
            buyUpgrade(this.layer, 2041)
        }
        if(hasMilestone("CD2New", 16) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 33) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) {
            buyUpgrade(this.layer, 3011)
            buyUpgrade(this.layer, 3021)
            buyUpgrade(this.layer, 3022)
            buyUpgrade(this.layer, 3031)
        }
        if(hasMilestone("CD5New", 4)) {
            buyUpgrade(this.layer, 4011)
            buyUpgrade(this.layer, 4021)
            buyUpgrade(this.layer, 4022)
            buyUpgrade(this.layer, 4031)
            buyUpgrade(this.layer, 4032)
            buyUpgrade(this.layer, 4033)
            buyUpgrade(this.layer, 4041)
            buyUpgrade(this.layer, 4042)
            buyUpgrade(this.layer, 4043)
            buyUpgrade(this.layer, 4044)
            buyUpgrade(this.layer, 4051)
            buyUpgrade(this.layer, 4061)
        }
    },
})

addLayer("CD2New", {
    name: "Turtle Doves",
    symbol: "CD2",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#2bff00",
    requires: new Decimal(5e3),
    resource: "Turtle Doves",
    baseResource: "CD1",
    baseAmount() {return player['CD1New'].points},
    type: "static",
    exponent() {
        let Exp = new Decimal(2)

        if(hasChallenge("CD6New", 21)) Exp = Exp.add(-0.025)

        return Exp
    },
    base: 1.5,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)

        if(hasChallenge("CD3New", 32)) mult = mult.times(1e-3)

        if(!(inChallenge("CD6New", 31))) mult = mult.times(buyableEffect("CD4New", 21))

        if(hasMilestone("CD5New", 1)) mult = mult.times(1e-3)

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
    layerShown() {return player["PTNew"].points.gte(1e3) || player[this.layer].points.gte(1)},
    branches: ["CD4New", "CD5New", "CD6New"],
    resetsNothing: true,
    autoPrestige() {return hasMilestone(this.layer, 11)},
    canBuyMax() {return hasMilestone("CD5New", 1)},
    onPrestige(gain) {
        let masterKeep = ["blank"]

        if(hasMilestone(this.layer, 8) || getBuyableAmount("CD4New", 22).gte(4)) masterKeep["upgrades"] = "upgrades"
        
        if(getBuyableAmount("CD4New", 22).gte(8)) masterKeep["points"] = "points"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('PTNew', PTKeep)
        layerDataReset('CD1New', CD1Keep)
    },
    infoboxes: {
        1: {
            title: "Your Second Verse",
            body() { return "You start and you fail you thought it would be simular to the first one but no." },
        },
    },
    tabFormat: {
        "Milestones": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' '+ layers[this.layer].resource },
                { "color": "#2bff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "milestones",
                "blank",
                "blank",
            ],
        },
    },
    milestones: {
        0: {
            requirementDescription() {
                return "1 Turtle Dove"
            },
            effectDescription() {
                return 'x5 Pratice Time Gain'
            },
            done() { return player[this.layer].points.gte(1) },
        },
        1: {
            requirementDescription() {
                return "2 Turtle Doves"
            },
            effectDescription() {
                return 'x1.5 Pratice Time and CD1 Gains'
            },
            done() { return player[this.layer].points.gte(2) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        2: {
            requirementDescription() {
                return "3 Turtle Doves"
            },
            effectDescription() {
                return 'x2 Pratice Time Gain and x1.5 CD1 Gain'
            },
            done() { return player[this.layer].points.gte(3) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        3: {
            requirementDescription() {
                return "4 Turtle Doves"
            },
            effectDescription() {
                return 'Unlock a Second CD1 Tree'
            },
            done() { return player[this.layer].points.gte(4) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        4: {
            requirementDescription() {
                return "5 Turtle Doves"
            },
            effectDescription() {
                return 'x4 CD1 Gain And x2 Pratice Time Gain'
            },
            done() { return player[this.layer].points.gte(5) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        5: {
            requirementDescription() {
                return "6 Turtle Doves"
            },
            effectDescription() {
                return 'x1.1 CD1 Gain'
            },
            done() { return player[this.layer].points.gte(6) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        6: {
            requirementDescription() {
                return "7 Turtle Doves"
            },
            effectDescription() {
                return 'Gain +1% of CD1 Gain/s (+1% CD1/s)'
            },
            done() { return player[this.layer].points.gte(7) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        7: {
            requirementDescription() {
                return "8 Turtle Doves"
            },
            effectDescription() {
                return 'x3 Pratice Time and CD1 Gains'
            },
            done() { return player[this.layer].points.gte(8) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        8: {
            requirementDescription() {
                return "9 Turtle Doves"
            },
            effectDescription() {
                return '+4% CD1/s'
            },
            done() { return player[this.layer].points.gte(9) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        9: {
            requirementDescription() {
                return "10 Turtle Doves"
            },
            effectDescription() {
                return 'Keep CD1 Upgrades On This Reset'
            },
            done() { return player[this.layer].points.gte(10) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        10: {
            requirementDescription() {
                return "11 Turtle Doves"
            },
            effectDescription() {
                return 'x5 CD1 Gain'
            },
            done() { return player[this.layer].points.gte(11) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        11: {
            requirementDescription() {
                return "12 Turtle Doves"
            },
            effectDescription() {
                return 'Autoreset For this Layer'
            },
            done() { return player[this.layer].points.gte(12) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        12: {
            requirementDescription() {
                return "17 Turtle Doves"
            },
            effectDescription() {
                return 'Autobuy The First Upgrade Tree and /1e22 CD3 Requirement'
            },
            done() { return player[this.layer].points.gte(17) && hasChallenge("CD3New", 12) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) && hasChallenge("CD3New", 12)},
        },
        13: {
            requirementDescription() {
                return "18 Turtle Doves"
            },
            effectDescription() {
                return 'CD3 Resets Nothing'
            },
            done() { return player[this.layer].points.gte(18) && hasChallenge("CD3New", 12) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) && hasChallenge("CD3New", 12)},
        },
        14: {
            requirementDescription() {
                return "21 Turtle Doves"
            },
            effectDescription() {
                return 'x3 CD1 Gain'
            },
            done() { return player[this.layer].points.gte(21) && getBuyableAmount("CD4New", 31).gte(4) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) && getBuyableAmount("CD4New", 31).gte(4)},
        },
        15: {
            requirementDescription() {
                return "22 Turtle Doves"
            },
            effectDescription() {
                return 'x1.2 CD4 Gain'
            },
            done() { return player[this.layer].points.gte(22) && getBuyableAmount("CD4New", 31).gte(4) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) && getBuyableAmount("CD4New", 31).gte(4)},
        },
        16: {
            requirementDescription() {
                return "30 Turtle Doves"
            },
            effectDescription() {
                return 'x2.1 CD1 Gain and Autobuy the Fourth Tree'
            },
            done() { return player[this.layer].points.gte(30) && hasMilestone("CD5New", 1) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) && hasMilestone("CD5New", 1)},
        },
    },
})

addLayer("CD3New", {
    name: "French hens",
    symbol: "CD3",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#ff0000",
    requires: new Decimal(1e33),
    resource: "Frendch hens",
    baseResource: "CD1",
    baseAmount() {return player['CD1New'].points},
    type: "static",
    exponent: 1,
    base: 100e18,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)

        if(hasMilestone("CD2New", 12)) mult = mult.times(100e-24)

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
    layerShown() {return player["PTNew"].points.gte(1e27) || player[this.layer].points.gte(1)},
    branches: ["CD4New", "CD5New", "CD6New"],
    resetsNothing: true,
    onPrestige(gain) {
        let masterKeep = ["blank"]

        if(hasMilestone("CD2New", 13) || getBuyableAmount("CD4New", 22).gte(4)) masterKeep["upgrades"] = "upgrades"
        
        if(hasMilestone("CD2New", 13) || getBuyableAmount("CD4New", 21).gte(4)) masterKeep["points"] = "points"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('PTNew', PTKeep)
        layerDataReset('CD1New', CD1Keep)
    },
    infoboxes: {
        1: {
            title: "Your Third Verse",
            body() { return "You Find French is a cool language. (Sorry for non-French Readers)" },
        },
    },
    tabFormat: {
        "Challenges": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' '+ layers[this.layer].resource },
                { "color": "#0000ff", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "challenges",
                "blank",
                "blank",
            ],
        },
    },
    challenges: {
        11: {
            name: "Hen 1",
            challengeDescription: "^0,5 Temps de pratique et Gains CD1",
            goalDescription: "5,000 heures de pratique",
            rewardDescription: "Débloque un troisième arbre",
            canComplete: function() {return player["PTNew"].points.gte(5e3)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(1) || inChallenge(this.layer, this.id)},
        },
        21: {
            name: "Hen 2",
            challengeDescription: "Tous les boosts CD2 sont désactivés",
            goalDescription: "2e38 Temps de pratique",
            rewardDescription: "Débloquez plus de jalons CD2",
            canComplete: function() {return player["PTNew"].points.gte(200e36)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(2) || inChallenge(this.layer, this.id)},
        },
        22: {
            name: "Hen 3",
            challengeDescription: "S'applique aux deux défis",
            goalDescription: "5,000 heures de pratique",
            rewardDescription: "x1,000 Temps de pratique et Gains CD1",
            canComplete: function() {return player["PTNew"].points.gte(5e3)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(3) || inChallenge(this.layer, this.id)},
        },
        31: {
            name: "Hen 4",
            challengeDescription: "^0,25 Temps de pratique. Cela fait un CD4 sans aucun gain",
            goalDescription: "1e55 Temps de pratique",
            rewardDescription: "Gain de CD4 x1.5",
            canComplete: function() {return player["PTNew"].points.gte(1e55)},
            completionLimit: 1,
            onEnter() {
                layers["CD4New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(4) && getBuyableAmount("CD4New", 31).gte(4)) || inChallenge(this.layer, this.id)},
        },
        32: {
            name: "Hen 5",
            challengeDescription: "^0.25 Le gain de temps de pratique et tous les boosts de CD2 sont désactivés. Ça en fait un CD5 sans aucun gain du tout",
            goalDescription: "1e73 Temps de Pratique",
            rewardDescription: "/1,000 CD2 Exigence et /1.1 Exigence CD5",
            canComplete: function() {return player["PTNew"].points.gte(1e73)},
            completionLimit: 1,
            onEnter() {
                layers["CD5New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(5) && hasMilestone("CD5New", 1)) || inChallenge(this.layer, this.id)},
        },
        33: {
            name: "Hen 6",
            challengeDescription: "^0.1 Gain de temps de pratique. Cela fait une réinitialisation CD6 sans gain",
            goalDescription: "1e79 temps de pratique",
            rewardDescription: "^1.05 Gain de temps de pratique",
            canComplete: function() {return player["PTNew"].points.gte(1e79)},
            completionLimit: 1,
            onEnter() {
                layers["CD5New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(5) && hasMilestone("CD5New", 1)) || inChallenge(this.layer, this.id)},
        },
    },
})

addLayer("CD4New", {
    name: "Calling birds",
    symbol: "CD4",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#7c3800",
    requires: new Decimal(18),
    resource: "Calling birds",
    baseResource: "CD2",
    baseAmount() {return player['CD2New'].points},
    type: "normal",
    exponent: 2,
    roundUpCost: true,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(5)
        
        if(hasUpgrade("CD1New", 4041)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 4042)) mult = mult.times(3.14)
        if(hasUpgrade("CD1New", 4043)) mult = mult.times(2.79)
        if(hasUpgrade("CD1New", 4044)) mult = mult.times(1.61)
        if(hasUpgrade("CD1New", 4051)) mult = mult.times(upgradeEffect('CD1New', 4051))
        if(hasUpgrade("CD1New", 4061)) mult = mult.times(upgradeEffect('CD1New', 4061))
        
        if(hasMilestone("CD2New", 15) && !(inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 32) || inChallenge("CD6New", 31) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33))) mult = mult.times(1.2)

        if(hasChallenge("CD3New", 31)) mult = mult.times(1.5)

        if(!(inChallenge("CD6New", 31))) mult = mult.times(buyableEffect(this.layer, 31))

        if(hasMilestone("CD5New", 4)) mult = mult.times(10)

        if(hasChallenge("CD6New", 31)) mult = mult.times(100)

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
    layerShown() {return player["PTNew"].points.gte(1e33) || player[this.layer].points.gte(1) || getBuyableAmount(this.layer, 11).add(getBuyableAmount(this.layer, 21)).add(getBuyableAmount(this.layer, 22)).gte(1)},
    branches: ["PTNew"],
    passiveGeneration() {
        let Gen = new Decimal(0)
        
        if(hasMilestone("CD5New", 4)) Gen = Gen.add(0.01)
        if(hasMilestone("CD5New", 5)) Gen = Gen.add(0.04)

        if(Gen.gt(0)) return Gen
    },
    resetsNothing: true,
    onPrestige(gain) {
        let masterKeep = ["blank"]

        if(getBuyableAmount("CD4New", 21).gte(4)) masterKeep["milestones"] = "milestones"
        if(getBuyableAmount("CD4New", 22).gte(8)) masterKeep["challenges"] = "challenges"
        
        if(hasMilestone("CD5New", 3)) masterKeep["points"] = "points"
        if(hasMilestone("CD5New", 3)) masterKeep["upgrades"] = "upgrades"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD2Keep = {}

        for (thing in masterKeep) {
			CD2Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD3Keep = {}

        for (thing in masterKeep) {
			CD3Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('PTNew', PTKeep)
        layerDataReset('CD1New', CD1Keep)
        layerDataReset('CD2New', CD2Keep)
        layerDataReset('CD3New', CD3Keep)
    },
    infoboxes: {
        1: {
            title: "Your Fourth Verse",
            body() { return "You Get with The Groove of the song." },
        },
    },
    tabFormat: {
        "Buyables": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' '+ layers[this.layer].resource },
                { "color": "#ad4e00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "buyables",
                "blank",
                "blank",
            ],
        },
    },
    buyables: {
        11: {
            title() {return "<h2>Faster Learning I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>x4 Practice Time Gain Per level (softcaped at x1,000) at Level 4 Autobuy The First Upgrade Tree at Level 8 Autobut The Second Upgrade Tree</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" Practice Time</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(new Decimal.min(new Decimal.max(new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(-1000), new Decimal(0)).pow(0.5).times(-1), new Decimal(0))) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
        },
        21: {
            title() {return "<h2>Faster Turtles I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>/10 CD2 Requirement Per level at Level 4 Keep all Milestones on this Reset at Level 8 CD2 Resets Nothing</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: /"+format(this.effect().pow(-1))+" CD2 Requirement</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return new Decimal(10).pow(getBuyableAmount(this.layer, this.id).times(-1)) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
        },
        22: {
            title() {return "<h2>Faster Hens I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>x4 CD1 Gain Per level (softcaped at x1,000) at Level 4 Row 2 Resets Don't Reset Upgrades at Level 8 Keep all Challenges on this Reset</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" CD1 Gain</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(new Decimal.min(new Decimal.max(new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(-1000), new Decimal(0)).pow(0.5).times(-1), new Decimal(0))) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
        },
        31: {
            title() {return "<h2>Faster Birds I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(2.25).pow(x.times(2))).add(8) },
            display() { return "<h3>x4 CD4 Gain Per level (caped at x1,000) at Level 4 Unlock a fourth Tree and More CD2 Milestones and Unlock a fourth Challenge</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" CD4 Gain</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return new Decimal.min(new Decimal(4).pow(getBuyableAmount(this.layer, this.id)), new Decimal(1e3)) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
        },
        32: {
            title() {return "<h2>Purer Gold I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(2.25).pow(x.times(2))).times(1e6) },
            display() { return "<h3>/1.01 CD5 Requirement Per level at Level 4 CD5 Resets Nothing</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: /"+format(this.effect().pow(-1))+" CD5 Requirement</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return new Decimal(1.01).pow(getBuyableAmount(this.layer, this.id).times(-1)) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            unlocked() {return hasMilestone("CD5New", 3)}
        },
        33: {
            title() {return "<h2>Faster Eggs I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(2.25).pow(x.times(2))).times(1e9) },
            display() { return "<h3>/1.01 CD6 Requirement Per level at Level 4 CD6 Resets Nothing</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: /"+format(this.effect().pow(-1))+" CD6 Requirement</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return new Decimal(1.01).pow(getBuyableAmount(this.layer, this.id).times(-1)) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            unlocked() {return hasChallenge("CD6New", 31)}
        },
    },
})

addLayer("CD5New", {
    name: "Golden rings",
    symbol: "CD5",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#f0d22b",
    requires: new Decimal(27),
    resource: "Golden rings",
    baseResource: "CD2",
    baseAmount() {return player['CD2New'].points},
    type: "static",
    exponent: 1,
    base: 1.075,
    roundUpCost: true,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)

        if(hasChallenge("CD3New", 32)) mult = mult.times(1/1.1)
            
        if(!(inChallenge("CD6New", 31))) mult = mult.times(buyableEffect("CD4New", 32))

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
    layerShown() {return player["PTNew"].points.gte(1e75) || player[this.layer].points.gte(1)},
    branches: ["PTNew"],
    resetsNothing: true,
    onPrestige(gain) {
        let masterKeep = ["blank"]

        if(hasMilestone(this.layer, 1)) masterKeep["milestones"] = "milestones"
        if(hasMilestone(this.layer, 1)) masterKeep["challenges"] = "challenges"
        
        if(getBuyableAmount("CD4New", 32).gte(4) && !(inChallenge("CD6New", 31))) masterKeep["points"] = "points"
        if(getBuyableAmount("CD4New", 32).gte(4) && !(inChallenge("CD6New", 31))) masterKeep["upgrades"] = "upgrades"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD2Keep = {}

        for (thing in masterKeep) {
			CD2Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD3Keep = {}

        for (thing in masterKeep) {
			CD3Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('PTNew', PTKeep)
        layerDataReset('CD1New', CD1Keep)
        layerDataReset('CD2New', CD2Keep)
        layerDataReset('CD3New', CD3Keep)
    },
    infoboxes: {
        1: {
            title: "Your Fifth Verse",
            body() { return "You Get Caught Off Gard with this Verse." },
        },
    },
    tabFormat: {
        "Milestones": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' '+ layers[this.layer].resource },
                { "color": "#f0d22b", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "milestones",
                "blank",
                "blank",
            ],
        },
    },
    milestones: {
        0: {
            requirementDescription() {
                return "1 Gold Ring"
            },
            effectDescription() {
                return '+20% CD1/s, Autobuy the Third Tree, and Unlock the Fifth Tree'
            },
            done() { return player[this.layer].points.gte(1) },
        },
        1: {
            requirementDescription() {
                return "2 Gold Rings"
            },
            effectDescription() {
                return 'Maxbuy CD2, /1,000 CD2 Requirement, Unlock 1 More CD2 Milestone'
            },
            done() { return player[this.layer].points.gte(2) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        2: {
            requirementDescription() {
                return "3 Gold Rings"
            },
            effectDescription() {
                return 'Keep All Challenges On this Reset, Keep All Milestones on this Reset, and Unlock a Fifth Challenge'
            },
            done() { return player[this.layer].points.gte(3) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        3: {
            requirementDescription() {
                return "4 Gold Rings"
            },
            effectDescription() {
                return 'x3 CD4 Gain, CD4 Resets Nothing, Unlock another Buyable'
            },
            done() { return player[this.layer].points.gte(4) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        4: {
            requirementDescription() {
                return "5 Gold Rings"
            },
            effectDescription() {
                return '+25% CD1/s, Autobuy The Fifth Upgrade Tree, x10 CD1 Gain, x10 CD4 Gain, and +1% CD4/s'
            },
            done() { return player[this.layer].points.gte(5) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        5: {
            requirementDescription() {
                return "6 Gold Rings"
            },
            effectDescription() {
                return '+50% CD1/s and +4% CD4/s'
            },
            done() { return player[this.layer].points.gte(5) && hasChallenge("CD6New", 32) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) && hasChallenge("CD6New", 32)},
        },
    },
})

addLayer("CD6New", {
    name: "Geese a-laying",
    symbol: "CD6",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#dadada",
    requires: new Decimal(33),
    resource: "Geese a-laying",
    baseResource: "CD2",
    baseAmount() {return player['CD2New'].points},
    type: "static",
    exponent: 1,
    base: 1.025,
    roundUpCost: true,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)
            
        if(!(inChallenge("CD6New", 31))) mult = mult.times(buyableEffect("CD4New", 33))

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
    layerShown() {return player["PTNew"].points.gte(1e100) || player[this.layer].points.gte(1)},
    branches: ["PTNew"],
    resetsNothing: true,
    onPrestige(gain) {
        let masterKeep = ["blank"]
        
        if(hasChallenge(this.layer, 21)) masterKeep["milestones"] = "milestones"
        if(hasChallenge(this.layer, 22)) masterKeep["challenges"] = "challenges"
        
        if(getBuyableAmount("CD4New", 33).gte(4) && !(inChallenge("CD6New", 31))) masterKeep["points"] = "points"
        if(getBuyableAmount("CD4New", 33).gte(4) && !(inChallenge("CD6New", 31))) masterKeep["upgrades"] = "upgrades"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD2Keep = {}

        for (thing in masterKeep) {
			CD2Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD3Keep = {}

        for (thing in masterKeep) {
			CD3Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('PTNew', PTKeep)
        layerDataReset('CD1New', CD1Keep)
        layerDataReset('CD2New', CD2Keep)
        layerDataReset('CD3New', CD3Keep)
    },
    infoboxes: {
        1: {
            title: "Your Sixth Verse",
            body() { return "You Get Back in with the song." },
        },
    },
    tabFormat: {
        "Challenges": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' '+ layers[this.layer].resource },
                { "color": "#dadada", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "challenges",
                "blank",
                "blank",
            ],
        },
    },
    challenges: {
        11: {
            name: "Egg 1",
            challengeDescription: "^0.5 Practice Time",
            goalDescription: "1e45 Practice Time",
            rewardDescription: "Unlock a Sixth Tree and x1,000 CD1 Gain",
            canComplete: function() {return player["PTNew"].points.gte(1e45)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(1) || inChallenge(this.layer, this.id)},
        },
        21: {
            name: "Egg 2",
            challengeDescription: "^0.5 Practice Time and All CD2 Boosts Don't Work",
            goalDescription: "1e44 Practice Time",
            rewardDescription: "Keep Milestones On this Reset and -0.025 CD2 Exponent",
            canComplete: function() {return player["PTNew"].points.gte(1e44)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(2) || inChallenge(this.layer, this.id)},
        },
        22: {
            name: "Egg 3",
            challengeDescription: "Apply First 3 CD3 Challenges",
            goalDescription: "1e14 Practice Time",
            rewardDescription: "Unlock a Sixth CD3 Challenge and Keep All challenges on this Reset",
            canComplete: function() {return player["PTNew"].points.gte(1e14)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(3) || inChallenge(this.layer, this.id)},
        },
        31: {
            name: "Egg 4",
            challengeDescription: "^0.5 Practice Time, All CD2 Boosts Don't Work, and All CD4 Buyables' Effects Do nothing",
            goalDescription: "1e21 Practice Time",
            rewardDescription: "Unlock a Sixth Buyable and x100 CD4 Gain",
            canComplete: function() {return player["PTNew"].points.gte(1e21)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(4) || inChallenge(this.layer, this.id)},
        },
        32: {
            name: "Egg 5",
            challengeDescription: "^0.5 Practice Time, All CD2 Boosts Don't Work, Apply First 3 CD3 Challenges, and Don't Autogain CD1",
            goalDescription: "100,000,000 Practice Time",
            rewardDescription: "Unlock 1 More CD5 Milestone",
            canComplete: function() {return player["PTNew"].points.gte(100e6)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(5) || inChallenge(this.layer, this.id)},
        },
        33: {
            name: "Egg 6",
            challengeDescription: "Apply All CD6 Challenge Effects",
            goalDescription: "100 Practice Time",
            rewardDescription: "x1,000 Practice Time and CD1 Gains",
            canComplete: function() {return player["PTNew"].points.gte(100)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(6) || inChallenge(this.layer, this.id)},
        },
    },
})
