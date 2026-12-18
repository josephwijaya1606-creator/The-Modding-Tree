addLayer("li", {
    name: "lithium", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "Li", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData(){
        return {
            unlocked: false,
    		points: decimalZero,
        }
    },
    color: "#CC7EFC",
    requires: new Decimal("1e153"), // Can be a function that takes requirement increases into account
    resource: "lithium", // Name of prestige currency
    baseResource: "helium", // Name of resource prestige is based on
    baseAmount() {return player.he.points}, // Get the current amount of baseResource
    type: "none", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 99.56, // Prestige currency exponent
    row: 2, // Row the layer is in on the tree (0 is the first row)
    getResetGain(){
        return layers.li.gain.finalgain()
    },
    gain:{
        init(){
            let gain = decimalZero
            if(layers.li.baseAmount().gte(layers.li.requires))gain = layers.li.baseAmount().div("1.34e150").log(10).div(4)
            return gain
        },
        mult(){
            let mult = decimalOne
            mult = applyeffect('mini',13,mult)
            return mult
        },
        exp(){
            let exp = decimalOne
            exp = applyeffect('li',12,exp)
            return exp
        },
        dilate(){
            let dilate = decimalOne
            return dilate
        },
        base(){
            return this.init().times(this.mult()).pow(this.exp())
        },
        finalgain(){
            if (this.softcap!=undefined) {
                return layers.h.gain.softcap[layers.h.gain.softcap.length-1].gainaft()
            }
            return this.base()
        }
    },
    effect(){
    if(!hasUpgrade('li',11))return decimalOne
    let eff = decimalOne
    eff = player.li.points.max(1).pow(2.71)
    return eff
    },
    effectDescription() {
    let text = undefined
    if(hasUpgrade('li',11))text = "previous resource times " + layerText('h2', this.layer, format(tmp[this.layer].effect))
    return text
    },
    tabFormat: {
        "Main": {
            content: [
                ["main-display",2],
                'resource-display',
                ["upgrades",[1,2,3,4]],
            ],
        },
    },
    upgrades: {
        11: {
            title: "lithium I",
            description: "unlock lithium effect,hydrogen point softcap strength/2",
            cost: new Decimal('10'),
            effect(){
                return new Decimal(0.5)
            },
        },
        12: {
            title: "lithium II",
            description: "lithium gain is squared",
            cost: new Decimal('100'),
            effect(){
                return new Decimal(2)
            },
            unlocked() {
                return hasUpgrade('li', 11)
            },
        },
        13: {
            title: "lithium III",
            description: "helium XIV also effect 3rd hydrogen softcap,hydrogen point softcap is more weak(dilate to ^0.6 -> dilate to ^0.65)",
            cost: new Decimal('500'),
            effect(){
                return upgradeEffect('he', 34)
            },
            unlocked() {
                return hasUpgrade('li', 12)
            },
        },
        14: {
            title: "lithium IV",
            description: "uncap hydrogen VIII,also affect effect booster,cube it,and finally stella III also effect 4th hydrogen softcap",
            cost: new Decimal('30000'),
            effect(){
                return upgradeEffect('h', 33)
            },
            unlocked() {
                return hasUpgrade('li', 13)
            },
        },
        15: {
            title: "lithium V",
            description: "remove 3rd hydrogen softcap,hydrogen^2,unlock a minigame",
            cost: new Decimal('100000'),
            effect(){
                return new Decimal(2)
            },
            unlocked() {
                return hasUpgrade('li', 14)
            },
        },
    },
    buyables: {
    },
    update(diff){
    },
    passiveGeneration: new Decimal(1),
    layerShown(){return hasUpgrade('he', 35)}
})
