addLayer("MSLRM", {
    name: "Millisecondless",
    symbol: "MSL",
    position: 15,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        time: new Decimal(0),
        timeEffecta: new Decimal(0),
        timeEffectb: new Decimal(0),
        timeEffectc: new Decimal(0),
        timeEffectd: new Decimal(0),
        timeEffecte: new Decimal(0),
    }},
    color: "#f470fe",
    requires: new Decimal(1e85),
    resource: "Millisecondless",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0.05,
    gainMult() {
        mult = new Decimal(1)

        if(getBuyableAmount(this.layer, 11).gte(1)) mult = mult.times(player[this.layer].timeEffecta)
	    if(getBuyableAmount('JARRM', 11).gte(1)) mult = mult.times(buyableEffect('JARRM', 11))
	    if(getBuyableAmount('JARRM', 21).gte(1)) mult = mult.times(buyableEffect('JARRM', 21))
	    if(getBuyableAmount('JARRM', 31).gte(1)) mult = mult.times(buyableEffect('JARRM', 31))
	    if(getBuyableAmount('JARRM', 61).gte(1)) mult = mult.times(buyableEffect('JARRM', 61))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 0,
    layerShown() {
        let vis = false
        if(hasMilestone('TLGRM', 16)) vis = true
        return vis
    },
    passiveGeneration() {
        let Gen = new Decimal(0)

        if(getBuyableAmount('WINRM', 31).gte(1)) Gen = Gen.add(0.25)
        if(getBuyableAmount('WSMRM', 51).gte(1)) Gen = Gen.add(0.75)
        if(hasMilestone('TLGRM', 24)) Gen = Gen.add(0.25)

        return Gen
    },
    Timegain() {
        let gain = new Decimal(0);

        if(getBuyableAmount(this.layer, 11).gte(1)) gain = new Decimal(0.001);

        if(getBuyableAmount(this.layer, 21).gte(1)) gain = gain.times(buyableEffect(this.layer, 21));
        if(getBuyableAmount(this.layer, 31).gte(1)) gain = gain.times(buyableEffect(this.layer, 31));
        if(getBuyableAmount(this.layer, 41).gte(1)) gain = gain.times(buyableEffect(this.layer, 41));
        if(getBuyableAmount(this.layer, 42).gte(1)) gain = gain.times(buyableEffect(this.layer, 42));
        if(getBuyableAmount(this.layer, 51).gte(1)) gain = gain.times(buyableEffect(this.layer, 51));
        if(getBuyableAmount(this.layer, 52).gte(1)) gain = gain.times(player[this.layer].timeEffectb);
        if(getBuyableAmount(this.layer, 61).gte(1)) gain = gain.times(buyableEffect(this.layer, 61));
        if(getBuyableAmount(this.layer, 71).gte(1)) gain = gain.times(buyableEffect(this.layer, 71));
        if(getBuyableAmount(this.layer, 91).gte(1)) gain = gain.times(buyableEffect(this.layer, 91));
        if(getBuyableAmount(this.layer, 101).gte(1)) gain = gain.times(buyableEffect(this.layer, 101));
        if(getBuyableAmount(this.layer, 102).gte(1)) gain = gain.times(buyableEffect(this.layer, 102));
        if(getBuyableAmount(this.layer, 111).gte(1)) gain = gain.times(buyableEffect(this.layer, 111));
        if(getBuyableAmount(this.layer, 121).gte(1)) gain = gain.times(buyableEffect(this.layer, 121));
        if(getBuyableAmount('WSMRM', 21).gte(1)) gain = gain.times(buyableEffect('WSMRM', 21));
        if(getBuyableAmount('WSMRM', 31).gte(1)) gain = gain.times(buyableEffect('WSMRM', 31));
        if(getBuyableAmount('DNTRM', 31).gte(1)) gain = gain.times(buyableEffect('DNTRM', 31));
        if(getBuyableAmount('WSMRM', 41).gte(1)) gain = gain.times(buyableEffect('WSMRM', 41));
        if(getBuyableAmount('WSMRM', 51).gte(1)) gain = gain.times(buyableEffect('WSMRM', 51));
	    if(getBuyableAmount('JARRM', 11).gte(1)) gain = gain.times(buyableEffect('JARRM', 11));
	    if(getBuyableAmount('JARRM', 21).gte(1)) gain = gain.times(buyableEffect('JARRM', 21));
	    if(getBuyableAmount('JARRM', 31).gte(1)) gain = gain.times(buyableEffect('JARRM', 31));
	    if(getBuyableAmount('JARRM', 61).gte(1)) gain = gain.times(buyableEffect('JARRM', 61));

        let exp = new Decimal(1);

        mult = mult.pow(exp);

        return gain
    },
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Welcome to the Class 0 Note: ITW Apply to All Classes" },
        },
        2: {
            title: "Info About this layer 2",
            body() { return "Time is Good" },
        },
    },
    resetDescription: "Reset Skill For ",
    tooltip() {
        if(getBuyableAmount(this.layer, 11).lte(0)) return format(player[this.layer].points)+" "+this.name
        if(player[this.layer].time.lt(1)) return format(player[this.layer].points)+" "+this.name+"<br>"+format(player[this.layer].time.times(1e3))+" ms of Time"
        if(player[this.layer].time.lt(60)) return format(player[this.layer].points)+" "+this.name+"<br>"+format(player[this.layer].time)+" s of Time"
        if(player[this.layer].time.lt(3.6e3)) return format(player[this.layer].points)+" "+this.name+"<br>"+format(player[this.layer].time.times(1/60))+" m of Time"
        if(player[this.layer].time.lt(86.4e3)) return  format(player[this.layer].points)+" "+this.name+"<br>"+format(player[this.layer].time.times(1/3.6e3))+" h of Time"
        if(player[this.layer].time.lt(31.5576e6)) return format(player[this.layer].points)+" "+this.name+"<br>"+format(player[this.layer].time.times(1/86.3e3))+" Ds of Time"
        if(player[this.layer].time.gte(31.5576e6)) return format(player[this.layer].points)+" "+this.name+"<br>"+format(player[this.layer].time.times(1/31.5576e6))+" Ys of Time"
    },
    tabFormat: {
        "Upgrades": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Millisecondless (MSL)' },
                    { "color": "#fac2ff", "font-size": "24px" }],
                "blank",
                ["row", [["buyable", 11]]],
                "blank",
                "blank",
                ["row", [["buyable", 21]]],
                "blank",
                "blank",
                ["row", [["buyable", 31]]],
                "blank",
                "blank",
                ["row", [["buyable", 41], "blank", "blank", "blank", "blank", ["buyable", 42]]],
                "blank",
                "blank",
                ["row", [["buyable", 51], "blank", "blank", "blank", "blank", ["buyable", 52]]],
                "blank",
                "blank",
                ["row", [["buyable", 61]]],
                "blank",
                "blank",
                ["row", [["buyable", 71]]],
                "blank",
                "blank",
                ["row", [["buyable", 81]]],
                "blank",
                "blank",
                ["row", [["buyable", 91]]],
                "blank",
                "blank",
                ["row", [["buyable", 101], "blank", "blank", "blank", "blank", ["buyable", 102]]],
                "blank",
                "blank",
                ["row", [["buyable", 111]]],
                "blank",
                "blank",
                ["row", [["buyable", 121]]],
                "blank",
                "blank",
                ["row", [["buyable", 131]]],
            ],
        },
        "Time": {
            content: [
                ["infobox", 2],
                "blank",
                ["display-text",
                    function() {
                        if(player[this.layer].time.lt(1)) return 'You have ' + format(player[this.layer].time.times(1e3)) + ' milliseconds of Time'
                        if(player[this.layer].time.lt(60)) return 'You have ' + format(player[this.layer].time) + ' seconds of Time'
                        if(player[this.layer].time.lt(3.6e3)) return 'You have ' + format(player[this.layer].time.times(1/60)) + ' minutes of Time'
                        if(player[this.layer].time.lt(86.4e3)) return 'You have ' + format(player[this.layer].time.times(1/3.6e3)) + ' hours of Time'
                        if(player[this.layer].time.lt(31.5576e6)) return 'You have ' + format(player[this.layer].time.times(1/86.4e3)) + ' Days of Time'
                        if(player[this.layer].time.gte(31.5576e6)) return 'You have ' + format(player[this.layer].time.times(1/31.5576e6)) + ' Years of Time'
                    },
                    { "color": "#fac2ff", "font-size": "24px" }],
                ["display-text",
                    function() {
                        if(player[this.layer].time.lt(1)) return '+' + format(layers[this.layer].Timegain().times(1e3)) + ' milliseconds of Time/s'
                        if(player[this.layer].time.lt(60)) return '+' + format(layers[this.layer].Timegain()) + ' seconds of Time/s'
                        if(player[this.layer].time.lt(3.6e3)) return '+' + format(layers[this.layer].Timegain().times(1/60)) + ' minutes of Time/s'
                        if(player[this.layer].time.lt(86.4e3)) return '+' + format(layers[this.layer].Timegain().times(1/3.6e3)) + ' hours of Time/s'
                        if(player[this.layer].time.lt(31.5576e6)) return '+' + format(layers[this.layer].Timegain().times(1/86.4e3)) + ' Days of Time/s'
                        if(player[this.layer].time.gte(31.5576e6)) return '+' + format(layers[this.layer].Timegain().times(1/31.5576e6)) + ' Years of Time/s'
                    },
                    { "color": "#fac2ff", "font-size": "16px" }],
                ["display-text",
                    function() { return 'x' + format(player[this.layer].timeEffect) + ' Millisecondless' },
                    { "color": "#fac2ff", "font-size": "24px" }],
                ["display-text",
                    function() { if(getBuyableAmount(this.layer, 52).gte(1)) return 'x' + format(player[this.layer].timeEffectb) + ' Time' },
                    { "color": "#fac2ff", "font-size": "24px" }],
                ["display-text",
                    function() { if(getBuyableAmount(this.layer, 81).gte(1)) return 'x' + format(player[this.layer].timeEffectc) + ' Skill' },
                    { "color": "#fac2ff", "font-size": "24px" }],
                ["display-text",
                    function() { if(getBuyableAmount('BSGRM', 11).gte(1)) return 'x' + format(player[this.layer].timeEffectd) + ' All Class Negitive Non-Static Layers' },
                    { "color": "#fac2ff", "font-size": "24px" }],
                ["display-text",
                    function() { if(getBuyableAmount('VTGRM', 31).gte(1)) return '/' + format(player[this.layer].timeEffecte) + ' Ca$h Requirement' },
                    { "color": "#fac2ff", "font-size": "24px" }],
            ],
            unlocked() {return getBuyableAmount('MSLRM', 11).gte(1)},
        },
        "Reset": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Millisecondless (MSL)' },
                    { "color": "#fac2ff", "font-size": "24px" }],
                "blank",
                "prestige-button",
            ],
            unlocked() {return layers['MSLRM'].passiveGeneration().lt(0.25)},
        },
        "Autogain": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Millisecondless (MSL)' },
                    { "color": "#fac2ff", "font-size": "24px" }],
                ["display-text",
                    function() { return 'You are gaining +' + format(layers[this.layer].passiveGeneration().times(getResetGain(this.layer))) + ' MSL/s and the percent is '+format(layers[this.layer].passiveGeneration().times(100))+'%' },
                    { "color": "#fac2ff", "font-size": "16px" }],
            ],
            unlocked() {return layers['MSLRM'].passiveGeneration().gt(0)},
        },
    },
    buyables: {
        11: {
            title() {return "<h2>MSL #1</h2>"},
            cost(x) { return new Decimal(1) },
            display() { return "<h2>Unlock Time and gain +1/ms</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [21],
        },
        21: {
            title() {return "<h2>MSL #2</h2>"},
            cost(x) { return new Decimal(1) },
            display() { return "<h2>x2 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(1).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [31],
            unlocked() {return getBuyableAmount(this.layer, 11).gte(1)},
        },
        31: {
            title() {return "<h2>MSL #3</h2>"},
            cost(x) { return new Decimal(3) },
            display() { return "<h2>x1.5 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(0.5).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [41, 42],
            unlocked() {return getBuyableAmount(this.layer, 21).gte(1)},
        },
        41: {
            title() {return "<h2>MSL #4</h2>"},
            cost(x) { return new Decimal(10) },
            display() { return "<h2>x5 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(4).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [51],
            unlocked() {return getBuyableAmount(this.layer, 31).gte(1)},
        },
        42: {
            title() {return "<h2>MSL #5</h2>"},
            cost(x) { return new Decimal(10) },
            display() { return "<h2>xpi Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(2.14159).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [52],
            unlocked() {return getBuyableAmount(this.layer, 31).gte(1)},
        },
        51: {
            title() {return "<h2>MSL #6</h2>"},
            cost(x) { return new Decimal(25) },
            display() { return "<h2>x2 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(1).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [61],
            unlocked() {return getBuyableAmount(this.layer, 41).gte(1)},
        },
        52: {
            title() {return "<h2>MSL #7</h2>"},
            cost(x) { return new Decimal(25) },
            display() { return "<h2>Unlock another Time boost</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [61],
            unlocked() {return getBuyableAmount(this.layer, 42).gte(1)},
        },
        61: {
            title() {return "<h2>MSL #8</h2>"},
            cost(x) { return new Decimal(35) },
            display() { return "<h2>x2.5 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(1.5).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [71],
            unlocked() {return getBuyableAmount(this.layer, 51).gte(1) && getBuyableAmount(this.layer, 52).gte(1)},
        },
        71: {
            title() {return "<h2>MSL #9</h2>"},
            cost(x) { return new Decimal(35) },
            display() { return "<h2>x3.75 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(2.75).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [81],
            unlocked() {return getBuyableAmount(this.layer, 61).gte(1)},
        },
        81: {
            title() {return "<h2>MSL #10</h2>"},
            cost(x) { return new Decimal(50) },
            display() { return "<h2>Unlock another Time boost</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [91],
            unlocked() {return getBuyableAmount(this.layer, 71).gte(1)},
        },
        91: {
            title() {return "<h2>MSL #11</h2>"},
            cost(x) { return new Decimal(125) },
            display() { return "<h2>x10 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(9).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [101, 102],
            unlocked() {return getBuyableAmount(this.layer, 81).gte(1)},
        },
        101: {
            title() {return "<h2>MSL #12</h2>"},
            cost(x) { return new Decimal(250) },
            display() { return "<h2>x10 Time again</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(9).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [111],
            unlocked() {return getBuyableAmount(this.layer, 91).gte(1)},
        },
        102: {
            title() {return "<h2>MSL #13</h2>"},
            cost(x) { return new Decimal(2026) },
            display() { return "<h2>x5 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(4).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [111],
            unlocked() {return getBuyableAmount(this.layer, 91).gte(1)},
        },
        111: {
            title() {return "<h2>MSL #14</h2>"},
            cost(x) { return new Decimal(250e3) },
            display() { return "<h2>x20 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(19).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [121],
            unlocked() {return (getBuyableAmount(this.layer, 101).gte(1) || getBuyableAmount(this.layer, 101).gte(1)) && getBuyableAmount('WINRM', 11).gte(1)},
        },
        121: {
            title() {return "<h2>MSL #15</h2>"},
            cost(x) { return new Decimal(25e6) },
            display() { return "<h2>x2 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(1).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [131],
            unlocked() {return getBuyableAmount(this.layer, 111).gte(1)},
        },
        131: {
            title() {return "<h2>MSL #16</h2>"},
            cost(x) { return new Decimal(1e9) },
            display() { return "<h2>x100 Win</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return getBuyableAmount(this.layer, this.id).times(99).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [],
            unlocked() {return getBuyableAmount(this.layer, 121).gte(1)},
        },
    },
    deactivated() {
        let inactive = false
        if(player['ITWRM'].ActiveChallenge) inactive = true
        return inactive
    },
    automate() {
        player[this.layer].time = player[this.layer].time.add(layers[this.layer].Timegain().times(0.05));

        let effect = new Decimal(1);

        effect = new Decimal(1.5).pow(player[this.layer].time.add(1).pow(0.25).add(-1));

        player[this.layer].timeEffecta = effect;

        effect = new Decimal(2).pow(new Decimal.max(player[this.layer].time.add(-99e-3), new Decimal(1)).pow(0.25).log10());

        player[this.layer].timeEffectb = effect;

        effect = new Decimal(5e3).pow(new Decimal.max(player[this.layer].time.add(-5), new Decimal(1)).pow(1.2).log10());

        player[this.layer].timeEffectc = effect;

        effect = new Decimal(1.5).pow(new Decimal.max(player[this.layer].time.add(-1577880000), new Decimal(1)).pow(1.2).log10());

        player[this.layer].timeEffectd = effect;

        effect = new Decimal(10).pow(new Decimal.max(player[this.layer].time.add(-1262304000000), new Decimal(1)).pow(7).log10());

        player[this.layer].timeEffecte = effect;

        if(hasMilestone('TLGRM', 21)) {
            if(layers[this.layer].buyables[11].canAfford() && getBuyableAmount(this.layer, 11).lt(layers[this.layer].buyables[11].purchaseLimit)) {
                layers[this.layer].buyables[11].buy()
            };
            if(layers[this.layer].buyables[21].canAfford() && getBuyableAmount(this.layer, 21).lt(layers[this.layer].buyables[21].purchaseLimit)) {
                layers[this.layer].buyables[21].buy()
            };
            if(layers[this.layer].buyables[31].canAfford() && getBuyableAmount(this.layer, 31).lt(layers[this.layer].buyables[31].purchaseLimit)) {
               layers[this.layer].buyables[31].buy()
            };
            if(layers[this.layer].buyables[41].canAfford() && getBuyableAmount(this.layer, 41).lt(layers[this.layer].buyables[41].purchaseLimit)) {
                layers[this.layer].buyables[41].buy()
            };
            if(layers[this.layer].buyables[42].canAfford() && getBuyableAmount(this.layer, 42).lt(layers[this.layer].buyables[42].purchaseLimit)) {
                layers[this.layer].buyables[42].buy()
            };
            if(layers[this.layer].buyables[51].canAfford() && getBuyableAmount(this.layer, 51).lt(layers[this.layer].buyables[51].purchaseLimit)) {
                layers[this.layer].buyables[51].buy()
            };
            if(layers[this.layer].buyables[52].canAfford() && getBuyableAmount(this.layer, 52).lt(layers[this.layer].buyables[52].purchaseLimit)) {
                layers[this.layer].buyables[52].buy()
            };
            if(layers[this.layer].buyables[61].canAfford() && getBuyableAmount(this.layer, 61).lt(layers[this.layer].buyables[61].purchaseLimit)) {
                layers[this.layer].buyables[61].buy()
            };
            if(layers[this.layer].buyables[71].canAfford() && getBuyableAmount(this.layer, 71).lt(layers[this.layer].buyables[71].purchaseLimit)) {
                layers[this.layer].buyables[71].buy()
            };
            if(layers[this.layer].buyables[81].canAfford() && getBuyableAmount(this.layer, 81).lt(layers[this.layer].buyables[81].purchaseLimit)) {
               layers[this.layer].buyables[81].buy()
            };
            if(layers[this.layer].buyables[91].canAfford() && getBuyableAmount(this.layer, 91).lt(layers[this.layer].buyables[91].purchaseLimit)) {
                layers[this.layer].buyables[91].buy()
            };
            if(layers[this.layer].buyables[101].canAfford() && getBuyableAmount(this.layer, 101).lt(layers[this.layer].buyables[101].purchaseLimit)) {
                layers[this.layer].buyables[101].buy()
            };
            if(layers[this.layer].buyables[102].canAfford() && getBuyableAmount(this.layer, 102).lt(layers[this.layer].buyables[102].purchaseLimit)) {
                layers[this.layer].buyables[102].buy()
            };
            if(layers[this.layer].buyables[111].canAfford() && getBuyableAmount(this.layer, 111).lt(layers[this.layer].buyables[111].purchaseLimit)) {
                layers[this.layer].buyables[111].buy()
            };
            if(layers[this.layer].buyables[121].canAfford() && getBuyableAmount(this.layer, 121).lt(layers[this.layer].buyables[121].purchaseLimit)) {
                layers[this.layer].buyables[121].buy()
            };
            if(layers[this.layer].buyables[131].canAfford() && getBuyableAmount(this.layer, 131).lt(layers[this.layer].buyables[131].purchaseLimit)) {
               layers[this.layer].buyables[131].buy()
            };
        }
    },
})

addLayer("WINRM", {
    name: "Win",
    symbol: "WIN",
    position: 16,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#2877e7",
    requires: new Decimal(1e140),
    resource: "Win",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0.05,
    gainMult() {
        mult = new Decimal(1)

        if(getBuyableAmount('MSLRM', 131).gte(1)) mult = mult.times(buyableEffect('MSLRM', 131))
	    if(getBuyableAmount('JARRM', 11).gte(1)) mult = mult.times(buyableEffect('JARRM', 11))
	    if(getBuyableAmount('JARRM', 21).gte(1)) mult = mult.times(buyableEffect('JARRM', 21))
	    if(getBuyableAmount('JARRM', 31).gte(1)) mult = mult.times(buyableEffect('JARRM', 31))
	    if(getBuyableAmount('JARRM', 61).gte(1)) mult = mult.times(buyableEffect('JARRM', 61))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 0,
    layerShown() {
        let vis = false
        if(hasMilestone('TLGRM', 18)) vis = true
        return vis
    },
    passiveGeneration() {
        let Gen = new Decimal(0)

        if(getBuyableAmount(this.layer, 41).gte(1)) Gen = Gen.add(0.25)
        if(getBuyableAmount('WSMRM', 51).gte(1)) Gen = Gen.add(0.75)
        if(hasMilestone('TLGRM', 24)) Gen = Gen.add(0.25)

        return Gen
    },
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Not Winning the Game BTW" },
        },
    },
    resetDescription: "Reset Skill For ",
    tabFormat: {
        "Upgrades": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Win (WIN)' },
                    { "color": "#0badff", "font-size": "24px" }],
                "blank",
                ["row", [["buyable", 11]]],
                "blank",
                "blank",
                ["row", [["buyable", 21]]],
                "blank",
                "blank",
                ["row", [["buyable", 31]]],
                "blank",
                "blank",
                ["row", [["buyable", 41]]],
                "blank",
                "blank",
                ["row", [["buyable", 51]]],
            ],
        },
        "Reset": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Win (WIN)' },
                    { "color": "#0badff", "font-size": "24px" }],
                "blank",
                "prestige-button",
            ],
            unlocked() {return layers['WINRM'].passiveGeneration().lt(0.25)},
        },
        "Autogain": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Win (WIN)' },
                    { "color": "#0badff", "font-size": "24px" }],
                ["display-text",
                    function() { return 'You are gaining +' + format(layers[this.layer].passiveGeneration().times(getResetGain(this.layer))) + ' WIN/s and the percent is '+format(layers[this.layer].passiveGeneration().times(100))+'%' },
                    { "color": "#0badff", "font-size": "16px" }],
            ],
            unlocked() {return layers['WINRM'].passiveGeneration().gt(0)},
        },
    },
    buyables: {
        11: {
            title() {return "<h2>Win #1</h2>"},
            cost(x) { return new Decimal(1) },
            display() { return "<h2>Unlock More MSL Upgrades</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [21],
        },
        21: {
            title() {return "<h2>Win #2</h2>"},
            cost(x) { return new Decimal(1e3) },
            display() { return "<h2>/1e35 Ca$h Requirement</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: /"+format(this.effect())+"</h3>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(1e35).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [31],
            unlocked() {return getBuyableAmount(this.layer, 11).gte(1)},
        },
        31: {
            title() {return "<h2>Win #3</h2>"},
            cost(x) { return new Decimal(50e3) },
            display() { return "<h2>Autogain 25% of MSL/s and Remove its Reset Button</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [41],
            unlocked() {return getBuyableAmount(this.layer, 21).gte(1) && getBuyableAmount('WSMRM', 11).gte(1)},
        },
        41: {
            title() {return "<h2>Win #4</h2>"},
            cost(x) { return new Decimal(50e3) },
            display() { return "<h2>Autogain 25% of WIN/s and Remove its Reset Button</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [51],
            unlocked() {return getBuyableAmount(this.layer, 31).gte(1)},
        },
        51: {
            title() {return "<h2>Win #5</h2>"},
            cost(x) { return new Decimal(50e3) },
            display() { return "<h2>Autogain 25% of WSM/s and Remove its Reset Button and Unlock More WSM Upgrades</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [],
            unlocked() {return getBuyableAmount(this.layer, 41).gte(1)},
        },
    },
    deactivated() {
        let inactive = false
        if(player['ITWRM'].ActiveChallenge) inactive = true
        return inactive
    },
    automate() {
        if(hasMilestone('TLGRM', 21)) {
            if(layers[this.layer].buyables[11].canAfford() && getBuyableAmount(this.layer, 11).lt(layers[this.layer].buyables[11].purchaseLimit)) {
                layers[this.layer].buyables[11].buy()
            };
            if(layers[this.layer].buyables[21].canAfford() && getBuyableAmount(this.layer, 21).lt(layers[this.layer].buyables[21].purchaseLimit)) {
                layers[this.layer].buyables[21].buy()
            };
            if(layers[this.layer].buyables[31].canAfford() && getBuyableAmount(this.layer, 31).lt(layers[this.layer].buyables[31].purchaseLimit)) {
               layers[this.layer].buyables[31].buy()
            };
            if(layers[this.layer].buyables[41].canAfford() && getBuyableAmount(this.layer, 41).lt(layers[this.layer].buyables[41].purchaseLimit)) {
                layers[this.layer].buyables[41].buy()
            };
            if(layers[this.layer].buyables[51].canAfford() && getBuyableAmount(this.layer, 51).lt(layers[this.layer].buyables[51].purchaseLimit)) {
                layers[this.layer].buyables[51].buy()
            };
        }
    },
})

addLayer("WSMRM", {
    name: "Winsome",
    symbol: "WSM",
    position: 17,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#79cdff",
    requires: new Decimal(1e175),
    resource: "Winsome",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0.05,
    gainMult() {
        mult = new Decimal(1)
        
	    if(getBuyableAmount('JARRM', 11).gte(1)) mult = mult.times(buyableEffect('JARRM', 11))
	    if(getBuyableAmount('JARRM', 21).gte(1)) mult = mult.times(buyableEffect('JARRM', 21))
	    if(getBuyableAmount('JARRM', 31).gte(1)) mult = mult.times(buyableEffect('JARRM', 31))
	    if(getBuyableAmount('JARRM', 61).gte(1)) mult = mult.times(buyableEffect('JARRM', 61))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 0,
    layerShown() {
        let vis = false
        if(hasMilestone('TLGRM', 19)) vis = true
        return vis
    },
    passiveGeneration() {
        let Gen = new Decimal(0)

        if(getBuyableAmount('WINRM', 51).gte(1)) Gen = Gen.add(0.25)
        if(getBuyableAmount(this.layer, 51).gte(1)) Gen = Gen.add(0.75)
        if(hasMilestone('TLGRM', 24)) Gen = Gen.add(0.25)

        return Gen
    },
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Still Not Winning the Game" },
        },
    },
    resetDescription: "Reset Skill For ",
    tabFormat: {
        "Upgrades": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Winsome (WIN)' },
                    { "color": "#3ca8fe", "font-size": "24px" }],
                "blank",
                ["row", [["buyable", 11]]],
                "blank",
                "blank",
                ["row", [["buyable", 21]]],
                "blank",
                "blank",
                ["row", [["buyable", 31]]],
                "blank",
                "blank",
                ["row", [["buyable", 41]]],
                "blank",
                "blank",
                ["row", [["buyable", 51]]],
            ],
        },
        "Reset": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Winsome (WSM)' },
                    { "color": "#3ca8fe", "font-size": "24px" }],
                "blank",
                "prestige-button",
            ],
            unlocked() {return layers['WSMRM'].passiveGeneration().lt(0.25)},
        },
        "Autogain": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Winsome (WSM)' },
                    { "color": "#3ca8fe", "font-size": "24px" }],
                ["display-text",
                    function() { return 'You are gaining +' + format(layers[this.layer].passiveGeneration().times(getResetGain(this.layer))) + ' WSM/s and the percent is '+format(layers[this.layer].passiveGeneration().times(100))+'%' },
                    { "color": "#3ca8fe", "font-size": "16px" }],
            ],
            unlocked() {return layers['WSMRM'].passiveGeneration().gt(0)},
        },
    },
    buyables: {
        11: {
            title() {return "<h2>WSM #1</h2>"},
            cost(x) { return new Decimal(1) },
            display() { return "<h2>Unlock More Win Upgrades</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [21],
        },
        21: {
            title() {return "<h2>WSM #2</h2>"},
            cost(x) { return new Decimal(1) },
            display() { return "<h2>x25 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(24).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [31],
            unlocked() {return getBuyableAmount(this.layer, 11).gte(1) && getBuyableAmount('WINRM', 51).gte(1)},
        },
        31: {
            title() {return "<h2>WSM #3</h2>"},
            cost(x) { return new Decimal(5) },
            display() { return "<h2>x40 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(39).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [41],
            unlocked() {return getBuyableAmount(this.layer, 21).gte(1)},
        },
        41: {
            title() {return "<h2>WSM #4</h2>"},
            cost(x) { return new Decimal(500) },
            display() { return "<h2>x10 Time</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(9).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [51],
            unlocked() {return getBuyableAmount('DNTRM', 51).gte(1)},
        },
        51: {
            title() {return "<h2>WSM #5</h2>"},
            cost(x) { return new Decimal(500) },
            display() { return "<h2>x25 Time again and +75% of MSL, Win and WSM/s</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(24).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [],
            unlocked() {return getBuyableAmount(this.layer, 41).gte(1)},
        },
    },
    deactivated() {
        let inactive = false
        if(player['ITWRM'].ActiveChallenge) inactive = true
        return inactive
    },
    automate() {
        if(hasMilestone('TLGRM', 21)) {
            if(layers[this.layer].buyables[11].canAfford() && getBuyableAmount(this.layer, 11).lt(layers[this.layer].buyables[11].purchaseLimit)) {
                layers[this.layer].buyables[11].buy()
            };
            if(layers[this.layer].buyables[21].canAfford() && getBuyableAmount(this.layer, 21).lt(layers[this.layer].buyables[21].purchaseLimit)) {
                layers[this.layer].buyables[21].buy()
            };
            if(layers[this.layer].buyables[31].canAfford() && getBuyableAmount(this.layer, 31).lt(layers[this.layer].buyables[31].purchaseLimit)) {
               layers[this.layer].buyables[31].buy()
            };
            if(layers[this.layer].buyables[41].canAfford() && getBuyableAmount(this.layer, 41).lt(layers[this.layer].buyables[41].purchaseLimit)) {
                layers[this.layer].buyables[41].buy()
            };
            if(layers[this.layer].buyables[51].canAfford() && getBuyableAmount(this.layer, 51).lt(layers[this.layer].buyables[51].purchaseLimit)) {
                layers[this.layer].buyables[51].buy()
            };
        }
    },
})

addLayer("DNTRM", {
    name: "Do Nothing",
    symbol: "DNT",
    position: 18,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#9fd1e5",
    requires: new Decimal(1e200),
    resource: "Do Nothing",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0.05,
    gainMult() {
        mult = new Decimal(1)

        if(getBuyableAmount(this.layer, 11).gte(1)) mult = mult.times(buyableEffect(this.layer, 11))
	    if(getBuyableAmount('JARRM', 11).gte(1)) mult = mult.times(buyableEffect('JARRM', 11))
	    if(getBuyableAmount('JARRM', 21).gte(1)) mult = mult.times(buyableEffect('JARRM', 21))
	    if(getBuyableAmount('JARRM', 31).gte(1)) mult = mult.times(buyableEffect('JARRM', 31))
	    if(getBuyableAmount('JARRM', 61).gte(1)) mult = mult.times(buyableEffect('JARRM', 61))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 0,
    layerShown() {
        let vis = false
        if(hasMilestone('TLGRM', 20)) vis = true
        return vis
    },
    passiveGeneration() {
        let Gen = new Decimal(1)

        return Gen
    },
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Don't Need To Do Anything" },
        },
    },
    resetDescription: "Reset Skill For ",
    tabFormat: {
        "Upgrades": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Do Nothing (DNT)' },
                    { "color": "#ffffff", "font-size": "24px" }],
                "blank",
                ["row", [["buyable", 11]]],
                "blank",
                "blank",
                ["row", [["buyable", 21]]],
                "blank",
                "blank",
                ["row", [["buyable", 31]]],
                "blank",
                "blank",
                ["row", [["buyable", 41]]],
                "blank",
                "blank",
                ["row", [["buyable", 51]]],
            ],
        },
        "Reset": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Do Nothing (DNT)' },
                    { "color": "#ffffff", "font-size": "24px" }],
                "blank",
                "prestige-button",
            ],
            unlocked() {return layers['DNTRM'].passiveGeneration().lt(0.25)},
        },
        "Autogain": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Do Nothing (DNT)' },
                    { "color": "#ffffff", "font-size": "24px" }],
                ["display-text",
                    function() { return 'You are gaining +' + format(layers[this.layer].passiveGeneration().times(getResetGain(this.layer))) + ' DNT/s and the percent is '+format(layers[this.layer].passiveGeneration().times(100))+'%' },
                    { "color": "#ffffff", "font-size": "16px" }],
            ],
            unlocked() {return layers['DNTRM'].passiveGeneration().gt(0)},
        },
    },
    buyables: {
        11: {
            title() {return "<h2>DNT #1</h2>"},
            cost(x) { return new Decimal(1) },
            display() { return "<h2>x2 DNT</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(1).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [21],
        },
        21: {
            title() {return "<h2>DNT #2</h2>"},
            cost(x) { return new Decimal(5) },
            display() { return "<h2>x2 Skill</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(1).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [31],
            unlocked() {return getBuyableAmount(this.layer, 11).gte(1)},
        },
        31: {
            title() {return "<h2>DNT #3</h2>"},
            cost(x) { return new Decimal(10) },
            display() { return "<h2>MSL Boost Time</h2><br><h3>log10(MSL + 1) / 10 + 1</h3><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return player['MSLRM'].points.add(1).log10().times(0.1).add(1) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [41],
            unlocked() {return getBuyableAmount(this.layer, 21).gte(1)},
        },
        41: {
            title() {return "<h2>DNT #4</h2>"},
            cost(x) { return new Decimal(50) },
            display() { return "<h2>Unlock The RLX Upgrades From ITW Challange Instant Win</h3><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [51],
            unlocked() {return getBuyableAmount(this.layer, 31).gte(1)},
        },
        51: {
            title() {return "<h2>DNT #5</h2>"},
            cost(x) { return new Decimal(100) },
            display() { return "<h2>Unlock More WSM Upgrades</h3><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [],
            unlocked() {return getBuyableAmount(this.layer, 41).gte(1)},
        },
    },
    deactivated() {
        let inactive = false
        if(player['ITWRM'].ActiveChallenge) inactive = true
        return inactive
    },
    automate() {
        if(layers[this.layer].buyables[11].canAfford() && getBuyableAmount(this.layer, 11).lt(layers[this.layer].buyables[11].purchaseLimit)) {
            layers[this.layer].buyables[11].buy()
        };
        if(layers[this.layer].buyables[21].canAfford() && getBuyableAmount(this.layer, 21).lt(layers[this.layer].buyables[21].purchaseLimit)) {
            layers[this.layer].buyables[21].buy()
        };
        if(layers[this.layer].buyables[31].canAfford() && getBuyableAmount(this.layer, 31).lt(layers[this.layer].buyables[31].purchaseLimit)) {
            layers[this.layer].buyables[31].buy()
        };
        if(layers[this.layer].buyables[41].canAfford() && getBuyableAmount(this.layer, 41).lt(layers[this.layer].buyables[41].purchaseLimit)) {
            layers[this.layer].buyables[41].buy()
        };
        if(layers[this.layer].buyables[51].canAfford() && getBuyableAmount(this.layer, 51).lt(layers[this.layer].buyables[51].purchaseLimit)) {
            layers[this.layer].buyables[51].buy()
        };
    },
})

addLayer("BSGRM", {
    name: "Blessing",
    symbol: "BSG",
    position: 19,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#36b08d", // 610064
    requires: new Decimal(1e256),
    resource: "Blessing",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0.05,
    gainMult() {
        mult = new Decimal(1)
        
	    if(getBuyableAmount('JARRM', 11).gte(1)) mult = mult.times(buyableEffect('JARRM', 11))
	    if(getBuyableAmount('JARRM', 21).gte(1)) mult = mult.times(buyableEffect('JARRM', 21))
	    if(getBuyableAmount('JARRM', 31).gte(1)) mult = mult.times(buyableEffect('JARRM', 31))
	    if(getBuyableAmount('JARRM', 61).gte(1)) mult = mult.times(buyableEffect('JARRM', 61))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 0,
    layerShown() {
        let vis = false
        if(hasMilestone('TLGRM', 22)) vis = true
        return vis
    },
    passiveGeneration() {
        let Gen = new Decimal(0)

        return Gen
    },
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "More Help Somehow?" },
        },
    },
    resetDescription: "Reset Skill For ",
    tabFormat: {
        "Upgrades": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Blessing (BSG)' },
                    { "color": "#31a180", "font-size": "24px" }],
                "blank",
                ["row", [["buyable", 11]]],
                "blank",
                "blank",
                ["row", [["buyable", 21]]],
                "blank",
                "blank",
                ["row", [["buyable", 31]]],
            ],
        },
        "Reset": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Blessing (BSG)' },
                    { "color": "#31a180", "font-size": "24px" }],
                "blank",
                "prestige-button",
            ],
            unlocked() {return layers['BSGRM'].passiveGeneration().lt(0.25)},
        },
        "Autogain": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Blessing (BSG)' },
                    { "color": "#31a180", "font-size": "24px" }],
                ["display-text",
                    function() { return 'You are gaining +' + format(layers[this.layer].passiveGeneration().times(getResetGain(this.layer))) + ' BSG/s and the percent is '+format(layers[this.layer].passiveGeneration().times(100))+'%' },
                    { "color": "#31a180", "font-size": "16px" }],
            ],
            unlocked() {return layers['BSGRM'].passiveGeneration().gt(0)},
        },
    },
    buyables: {
        11: {
            title() {return "<h2>BSG #1</h2>"},
            cost(x) { return new Decimal(1) },
            display() { return "<h2>Unlock Another Time Boost</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [21],
        },
        21: {
            title() {return "<h2>BSG #2</h2>"},
            cost(x) { return new Decimal(5) },
            display() { return "<h2>Multi Resets Nothing</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [31],
            unlocked() {return getBuyableAmount(this.layer, 11).gte(1)},
        },
        31: {
            title() {return "<h2>BSG #3</h2>"},
            cost(x) { return new Decimal(10) },
            display() { return "<h2>x1,000,000 Skill</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(999999).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [],
            unlocked() {return getBuyableAmount(this.layer, 21).gte(1)},
        },
    },
    deactivated() {
        let inactive = false
        if(player['ITWRM'].ActiveChallenge) inactive = true
        return inactive
    },
})

addLayer("VTGRM", {
    name: "Vintage",
    symbol: "VTG",
    position: 20,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#610064",
    requires: new Decimal(1e295),
    resource: "Vintage",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0.05,
    gainMult() {
        mult = new Decimal(1)
        
	    if(getBuyableAmount('JARRM', 11).gte(1)) mult = mult.times(buyableEffect('JARRM', 11))
	    if(getBuyableAmount('JARRM', 21).gte(1)) mult = mult.times(buyableEffect('JARRM', 21))
	    if(getBuyableAmount('JARRM', 31).gte(1)) mult = mult.times(buyableEffect('JARRM', 31))
	    if(getBuyableAmount('JARRM', 61).gte(1)) mult = mult.times(buyableEffect('JARRM', 61))

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 0,
    layerShown() {
        let vis = false
        if(hasMilestone('TLGRM', 23)) vis = true
        return vis
    },
    passiveGeneration() {
        let Gen = new Decimal(0)

        return Gen
    },
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "More Help Somehow?" },
        },
    },
    resetDescription: "Reset Skill For ",
    tabFormat: {
        "Upgrades": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Vintage (VTG)' },
                    { "color": "#ffffff", "font-size": "24px" }],
                "blank",
                ["row", [["buyable", 11]]],
                "blank",
                "blank",
                ["row", [["buyable", 21]]],
                "blank",
                "blank",
                ["row", [["buyable", 31]]],
            ],
        },
        "Reset": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Vintage (VTG)' },
                    { "color": "#ffffff", "font-size": "24px" }],
                "blank",
                "prestige-button",
            ],
            unlocked() {return layers['VTGRM'].passiveGeneration().lt(0.25)},
        },
        "Autogain": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Vintage (VTG)' },
                    { "color": "#ffffff", "font-size": "24px" }],
                ["display-text",
                    function() { return 'You are gaining +' + format(layers[this.layer].passiveGeneration().times(getResetGain(this.layer))) + ' VTG/s and the percent is '+format(layers[this.layer].passiveGeneration().times(100))+'%' },
                    { "color": "#ffffff", "font-size": "16px" }],
            ],
            unlocked() {return layers['VTGRM'].passiveGeneration().gt(0)},
        },
    },
    buyables: {
        11: {
            title() {return "<h2>VTG #1</h2>"},
            cost(x) { return new Decimal(1) },
            display() { return "<h2>Buy Max ДА ,XST, IFE and IFT</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [21],
        },
        21: {
            title() {return "<h2>VTG #2</h2>"},
            cost(x) { return new Decimal(10) },
            display() { return "<h2>Buy Max 1st Ca$h Buyable, All UIP, AUI, UUP Buyables, 2nd TES Buyable, All 'A' Buyables and All IF. Buyables</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [31],
        },
        31: {
            title() {return "<h2>VTG #3</h2>"},
            cost(x) { return new Decimal(25) },
            display() { return "<h2>Unlock Another Time Boost</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [],
        },
    },
    deactivated() {
        let inactive = false
        if(player['ITWRM'].ActiveChallenge) inactive = true
        return inactive
    },
})

addLayer("JARRM", {
    name: "Just Air",
    symbol: "JAR",
    position: 21,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#4344c9",
    requires: new Decimal("e360"),
    resource: "Air",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0.05,
    gainMult() {
        mult = new Decimal(1)
        
	    if(getBuyableAmount('JARRM', 11).gte(1)) mult = mult.times(buyableEffect('JARRM', 11))
	    if(getBuyableAmount('JARRM', 21).gte(1)) mult = mult.times(buyableEffect('JARRM', 21))
	    if(getBuyableAmount('JARRM', 31).gte(1)) mult = mult.times(buyableEffect('JARRM', 31))
        if(getBuyableAmount('JARRM', 51).gte(1)) mult = mult.times(10)
	    if(getBuyableAmount('JARRM', 61).gte(1)) mult = mult.times(buyableEffect('JARRM', 61))
        if(getBuyableAmount('JARRM', 71).gte(1)) mult = mult.times(100)

        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 0,
    layerShown() {
        let vis = false
        if(hasMilestone('TLGRM', 25)) vis = true
        return vis
    },
    passiveGeneration() {
        let Gen = new Decimal(0)

        if(getBuyableAmount('JARRM', 41).gte(1)) Gen = Gen.add(0.25)
        if(getBuyableAmount('JARRM', 51).gte(1)) Gen = Gen.add(0.75)

        return Gen
    },
    infoboxes: {
        1: {
            title: "Info About this layer",
            body() { return "Air" },
        },
    },
    resetDescription: "Reset Skill For ",
    tabFormat: {
        "Upgrades": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Air (JAR)' },
                    { "color": "#ffffff", "font-size": "24px" }],
                "blank",
                ["row", [["buyable", 11]]],
                "blank",
                "blank",
                ["row", [["buyable", 21]]],
                "blank",
                "blank",
                ["row", [["buyable", 31]]],
                "blank",
                "blank",
                ["row", [["buyable", 41]]],
                "blank",
                "blank",
                ["row", [["buyable", 51]]],
                "blank",
                "blank",
                ["row", [["buyable", 61]]],
                "blank",
                "blank",
                ["row", [["buyable", 71]]],
            ],
        },
        "Reset": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Air (JAR)' },
                    { "color": "#ffffff", "font-size": "24px" }],
                "blank",
                "prestige-button",
            ],
            unlocked() {return layers['JARRM'].passiveGeneration().lt(0.25)},
        },
        "Autogain": {
            content: [
                ["infobox", 1],
                "blank",
                ["display-text",
                    function() { return 'You have ' + format(player[this.layer].points) + ' Air (JAR)' },
                    { "color": "#ffffff", "font-size": "24px" }],
                ["display-text",
                    function() { return 'You are gaining +' + format(layers[this.layer].passiveGeneration().times(getResetGain(this.layer))) + ' JAR/s and the percent is '+format(layers[this.layer].passiveGeneration().times(100))+'%' },
                    { "color": "#ffffff", "font-size": "16px" }],
            ],
            unlocked() {return layers['JARRM'].passiveGeneration().gt(0)},
        },
    },
    buyables: {
        11: {
            title() {return "<h2>JAR #1</h2>"},
            cost(x) { return new Decimal(1) },
            display() { return "<h2>x10 All Non-Static Class -1 and 0 Layers upto this point and /10 All Static Class -1 Layers' Requirements</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(9).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [21],
        },
        21: {
            title() {return "<h2>JAR #2</h2>"},
            cost(x) { return new Decimal(10) },
            display() { return "<h2>Air Boost All Non-Static Class -1 and 0 Layers upto this point and / All Static Class -1 Layers' Requirements</h2><br><h3>Log10(Air + 1) + 1</h3><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(player[this.layer].points.add(1).log10()).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [31],
        },
        31: {
            title() {return "<h2>JAR #3</h2>"},
            cost(x) { return new Decimal(100) },
            display() { return "<h2>Air Boost All Non-Static Class -1 and 0 Layers upto this point again and / All Static Class -1 Layers' Requirements again</h2><br><h3>Log25(Air^2 + 1) + 1</h3><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(player[this.layer].points.pow(2).add(1).log(25)).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [41],
        },
        41: {
            title() {return "<h2>JAR #4</h2>"},
            cost(x) { return new Decimal(250) },
            display() { return "<h2>Gain 25% of Air/s And Remove Air's Reset Button</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [51],
        },
        51: {
            title() {return "<h2>JAR #5</h2>"},
            cost(x) { return new Decimal(200) },
            display() { return "<h2>Gain +75% of Air/s And x10 Air</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(9).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [61],
        },
        61: {
            title() {return "<h2>JAR #6</h2>"},
            cost(x) { return new Decimal(1e3) },
            display() { return "<h2>Air Boost All Non-Static Class -1 and 0 Layers upto this point again and / All Static Class -1 Layers' Requirements again</h2><br><h3>Log5(Air/100 + 1) + 1</h3><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+"</h3>" },
            effect() { return getBuyableAmount(this.layer, this.id).times(player[this.layer].points.times(1/100).add(1).log(5)).add(1) },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [71],
        },
        71: {
            title() {return "<h2>JAR #7</h2>"},
            cost(x) { return new Decimal(1e3) },
            display() { return "<h2>x100 Air and x10,000 Skill</h2><br><br><br><h2>Cost: "+format(this.cost())+"</h2>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            purchaseLimit: new Decimal(1),
            branches: [],
        },
    },
    deactivated() {
        let inactive = false
        if(player['ITWRM'].ActiveChallenge) inactive = true
        return inactive
    },
})
