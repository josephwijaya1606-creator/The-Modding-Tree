addLayer("mini", {
    name: "minigame", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "❃", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 2, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData(){
        return {
            unlocked: true,
    		points: decimalZero,
    		A:decimalZero,
        }
    },
    color: "#7D5D58",
    requires: new Decimal("0"), // Can be a function that takes requirement increases into account
    resource: "minigame points", // Name of prestige currency
    baseResource: "", // Name of resource prestige is based on
    baseAmount() {return decimalZero}, // Get the current amount of baseResource
    type: "none", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0, // Prestige currency exponent
    row: 'side', // Row the layer is in on the tree (0 is the first row)
    getResetGain(){
        let gain = layers.mini.gain.mult().pow(layers.mini.gain.exp())
        return gain
    },
    gain:{
        mult(){
            let mult = new decimal
            mult = mult.times(layers.mini.A.gain())
            return mult
        },
        exp(){
            let exp = decimalOne
            return exp
        },
        dilate(){
           let dilate = decimalOne
           return dilate
        },
    },
    A:{
        gain(){
            return layers.mini.A.mult().pow(layers.mini.A.exp())
        },
        mult(){
            let mult = new decimal(1e30)
            mult = mult.times(buyableEffect('mini', 11))
            mult = applyeffect('mini',15,mult)
            return mult
        },
        exp(){
            let exp = decimalOne
            return exp
        },
        update(diff){
            player.mini.A = player.mini.A.add(layers.mini.A.gain().times(diff))
            if (hasUpgrade('mini',22)) {
                layers.mini.buyables[11].buy()
            }
        },
    },
    tabFormat: {
        "A": {
            content: [
                ["main-display",2],
                ["raw-html",
                function(){ return (player.mini.A.gte('1e1000')?'':'You have ') + colorText("h2","#7D5757", format(player.mini.A)) + ' A<br><br>'}
                ],
                ["raw-html",
                function(){ return 'You are gaining ' + colorText("h2","#7D5757", format(layers.mini.A.gain())) + ' A per second<br><br>'}
                ],
                ["microtabs", "a"],
            ],
            buttonStyle:{'border-color':'#7D5757'}
        },
        "Info": {
            content: [
                ["main-display",2],
                ["raw-html",
                function(){ return 'Minigame point gain is the multiplication of all currency gain in minigames<br><br>'}
                ],
                ["raw-html",
                function(){ return 'current mult:' + format(layers.mini.gain.mult()) + '<br><br>'}
                ],
                ["raw-html",
                function(){ return 'and ^' + format(layers.mini.gain.exp()) + '<br><br>'}
                ],
            ],
        },
    },
    microtabs: {
        a: {
            "Main": {
                content: [
                    ["upgrades",[1,2,3,4]],
                ],
                buttonStyle:{'border-color':'#7D5757'}
            },
            "Buyables": {
                content: [
                    ["buyables",[1,2,3]],
                ],
                buttonStyle:{'border-color':'#7D5757'}
            },
            "Info": {
                content: [
                    ["raw-html",
                    function(){ return 'this minigame is inspired by imr<br><br>rank,tier,etc.,reset previous buyables,A points,Minigame points unless given a  "reset nothing" description<br><br>'}
                    ],
                    ["raw-html",
                    function(){ return 'current mult:' + format(layers.mini.A.mult()) + '<br><br>'}
                    ],
                    ["raw-html",
                    function(){ return 'and ^' + format(layers.mini.A.exp()) + '<br><br>'}
                    ],
                ],
            },
        },
    },
    upgrades: {
        11: {
            title: "A I",
            description: "every upgrades in this row makes Rank expbase add 1",
            cost: new Decimal('1000'),
            effect(){
                let mult = decimalZero
                let mult1 = new decimal(10)
                if(hasUpgrade('mini',11)) mult = mult.add(mult1)
                if(hasUpgrade('mini',12)) mult = mult.add(mult1)
                if(hasUpgrade('mini',13)) mult = mult.add(mult1)
                if(hasUpgrade('mini',14)) mult = mult.add(mult1)
                if(hasUpgrade('mini',15)) mult = mult.add(mult1)
                return mult
            },
            effectDisplay() { return'+' + format(upgradeEffect(this.layer, this.id)) }, // Add formatting to the effect
        },
        12: {
            title: "A II",
            description: "unlock tier",
            cost: new Decimal('100000'),
            unlocked:()=>hasUpgrade('mini', 11)
        },
        13: {
            title: "A III",
            description: "minigame points boost lithum",
            cost: new Decimal('10000000'),
            effect(){
                let mult = player.mini.points.pow(0.25)
                return mult.max(1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + 'x' }, // Add formatting to the effect
            unlocked:()=>hasUpgrade('mini', 12)
        },
        14: {
            title: "A IV",
            description: "tier gives free rank,rank reset and cost nothing",
            cost: new Decimal('5e10'),
            unlocked:()=>hasUpgrade('mini', 13)
        },
        15: {
            title: "A V",
            description: "log(hydrogen) boost A,bulk 5x rank",
            cost: new Decimal('1.5e15'),
            effect(){
                let eff = player.h.points.max(1).log(10).max(1)
                eff = applyexpeffect('mini',22,eff)
                return eff
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + 'x' }, // Add formatting to the effect
            unlocked:()=>hasUpgrade('mini', 14)
        },
        21: {
            title: "A VI",
            description: "tier effect base+0.1,bulk 5*rank,minigame point gives an exponential boost to hydrogen",
            cost: new Decimal('1e26'),
            effect: ()=> player.mini.points.max(1).log(10).max(1).log(2).max(1).log(2).max(1).pow(1.01).max(1),
            effectDisplay() { return '^'+format(upgradeEffect(this.layer, this.id))}, // Add formatting to the effect
            unlocked:()=>hasUpgrade('mini', 15)
        },
        22: {
            title: "A VII",
            description: "every 5 tier past 35 +^1 A V effect,auto buy rank,bulk 5x tier,tier reset nothing",
            cost: new Decimal('3e42'),
            effect (){
                let eff = player.mini.buyables[12].sub(35).div(5).floor().add(1).max(1)
                let start = new Decimal(10)
                if(hasUpgrade('mini',24)) start = start.add(10)
                if(hasUpgrade('mini',25)) start = start.add(10)
                start = start.add(buyableEffect('mini', 13))
                if(eff.gte(start)) eff = eff.sub(start).pow(0.2).add(start)
                return eff
            },
            effectDisplay() { return '^'+format(upgradeEffect(this.layer, this.id)) + (upgradeEffect(this.layer, this.id).gte(10)?'(softcapped)':'')}, // Add formatting to the effect
            unlocked:()=>hasUpgrade('mini', 21)
        },
        23: {
            title: "A VIII",
            description: "stella IX hardcap is softcap,bulk 20*rank and tier,0.125% rank add its exp base",
            cost: new Decimal('1e238'),
            effect (){
                let div = new Decimal(0.125)
                if(hasUpgrade('mini',24)) div = div.add(0.25)
                if(hasUpgrade('mini',25)) div = div.add(0.25)
                let eff = player.mini.buyables[11].div(100).times(div)
                let start = new Decimal(20)
                if(hasUpgrade('mini',25)) start = start.add(10)
                start = start.add(buyableEffect('mini', 13))
                if(eff.gte(start)) eff = eff.sub(start).pow(0.2).add(start)
                return eff
            },
            effectDisplay() { return '+'+format(upgradeEffect(this.layer, this.id)) + (upgradeEffect(this.layer, this.id).gte(20)?'(softcapped)':'')}, // Add formatting to the effect
            unlocked:()=>hasUpgrade('mini', 22)
        },
        24: {
            title: "A IX",
            description: "A VII softcap is 10 later,A VIII +0.25%,unlock tetr",
            cost: new Decimal(',1e278'),
            unlocked:()=>hasUpgrade('mini', 23)
        },
        25: {
            title: "A X",
            description: "A VII,A VIII and tier softcap start is 10 later,A VIII +0.25%,bulk 10x rank and tier",
            cost: new Decimal('8.57e857'),
            unlocked:()=>hasUpgrade('mini', 24)
        },
    },
    buyables: {
        11: {
            title: "Rank",
            unlocked() {
                return true
            },
            base(){
                let base = new Decimal(10)
                return base
            },
            cost(x) {
                return this.base().times(new Decimal(1.5).pow(x.pow(1.001)))
            },
            display() {
                let txt = [
                    "boost A by (x+1)^" + format(this.expbase()) + "<br>",
                    "Amount: " + formatWhole(getBuyableAmount(this.layer, this.id)),
                    (this.freelvl().gte(1)?'+' + formatWhole(this.freelvl()):''),
                    "<br>Currently: " + format(buyableEffect(this.layer, this.id)) + 'x',
                    "<br>Reqire: " + format(tmp[this.layer].buyables[this.id].cost) + " A"
                ]
                let f = ''
                for (let i of txt) {
                    f += i 
                }
                return f 
            },
            canAfford() {
                let can = player[this.layer].A.gte(this.cost())
                return can
            },
            buy(max=false) {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(this.buyamt(max)))
                if(!hasUpgrade('mini', 14)){
                    player[this.layer].points = decimalZero
                    player[this.layer].A = decimalZero
                }
            },
            bulk(){
                let bulk = decimalOne
                if(hasUpgrade('mini',15)) bulk = bulk.times(5)
                if(hasUpgrade('mini',21)) bulk = bulk.times(5)
                if(hasUpgrade('mini',23)) bulk = bulk.times(20)
                if(hasUpgrade('mini',25)) bulk = bulk.times(10)
                return bulk
            },
            maxamt() {
                let base = tmp[this.layer].buyables[this.id].base
                let exp = 1.5
                let exp2 = new Decimal(1.001)
                let amount = player.mini.A.div(base).max(1).log(exp).root(exp2).ceil()
                return amount
            },
            buyamt(max=false){
                let amt = this.maxamt().sub(getBuyableAmount(this.layer, this.id))
                if(!max)amt = amt.min(this.bulk())
                return amt
            },
            expbase(){
                let expbase = new Decimal(2)
                expbase = applyaddeffect('mini',11,expbase)
                expbase = expbase.add(buyableEffect('mini', 12))
                expbase = applyaddeffect('mini',23,expbase)
                return expbase
            },
            freelvl(){
                let free = decimalZero
                if(hasUpgrade('mini', 14))free = free.add(player.mini.buyables[12])
                return free
            },
            effect(x) {
                let lvl = x
                let free = this.freelvl()
                let amt = lvl.add(free)
                let eff = (amt.add(1)).pow(this.expbase())
                return eff.max(1)
            },
        },
        12: {
            title: "Tier",
            unlocked() {
                return hasUpgrade('mini', 12)
            },
            base(){
                let base = new Decimal(30)
                return base
            },
            cost(x) {
                return this.base().add(new Decimal(5).times(x.pow(1.001))).floor()
            },
            effbase(){
                let base = new Decimal(0.1)
                if(hasUpgrade('mini',21)) base = base.add(0.1)
                return base
            },
            display() {
                let txt = [
                    "add " + format(this.effbase()) + " to Rank expbase",
                    "<br>Amount: " + formatWhole(getBuyableAmount(this.layer, this.id)),
                    "<br>Currently: +" + format(buyableEffect(this.layer, this.id)),
                    (this.freelvl().gte(1)?'+' + formatWhole(this.freelvl()):''),
                    (getBuyableAmount(this.layer, this.id).gte(this.scstart())?'(softcapped)':''),
                    "<br>Reqire: " + formatWhole(tmp[this.layer].buyables[this.id].cost) + " Rank"
                ]
                let f = ''
                for (let i of txt) {
                    f += i 
                }
                return f
            },
            canAfford() {
                let can = player[this.layer].buyables[11].gte(this.cost())
                return can
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(this.buyamt()))
                if (!hasUpgrade('mini',22)) {  
                    player[this.layer].points = decimalZero
                    player[this.layer].A = decimalZero
                    player[this.layer].buyables[11] = decimalZero
                }
            },
            bulk(){
                let bulk = decimalOne
                if(hasUpgrade('mini',22)) bulk = bulk.times(5)
                if(hasUpgrade('mini',23)) bulk = bulk.times(20)
                if(hasUpgrade('mini',25)) bulk = bulk.times(10)
                return bulk
            },
            buyamt(max=false){
                let amt = this.maxamt().sub(getBuyableAmount(this.layer, this.id))
                if(!max)amt = amt.min(this.bulk())
                return amt
            },
            maxamt(){
                let base = this.base()
                let div = 5
                let exp = new Decimal(1.001)
                let amount = player.mini.buyables[11].sub(base).div(div).root(exp).ceil()
                if(player.mini.buyables[11].gte(layers.mini.buyables[12].cost(amount))) amount = amount.add(1)
                return amount
            },
            freelvl(){
                let free = decimalZero
                return free
            },
            scstart(){
                let start = new Decimal(150)
                if(hasUpgrade('mini',25)) start = start.add(10)
                start = start.add(buyableEffect('mini', 13))
                return start
            },
            effect(x) {
                let eff = x.times(this.effbase())
                if(eff.gte(this.scstart()))eff=eff.sub(this.scstart()).times(0.25).add(this.scstart())
                return eff.max(0)
            },
        },
        13: {
            title: "Tetr",
            unlocked() {
                return hasUpgrade('mini', 24)
            },
            base(){
                let base = new Decimal(830)
                return base
            },
            cost(x) {
                return this.base().add(new Decimal(10).times(x.pow(1.1))).floor()
            },
            effbase(){
                let base = new Decimal(1)
                return base
            },
            display() {
                let txt = [
                    "add " + format(this.effbase()) + " to A VII,A VIII and tier softcap start",
                    "<br>Amount: " + formatWhole(getBuyableAmount(this.layer, this.id)),
                    "<br>Currently: +" + format(buyableEffect(this.layer, this.id)),
                    (this.freelvl().gte(1)?'+' + formatWhole(this.freelvl()):''),
                    (getBuyableAmount(this.layer, this.id).gte(this.scstart())?'(softcapped)':''),
                    "<br>Reqire: " + formatWhole(tmp[this.layer].buyables[this.id].cost) + " Tier"
                ]
                let f = ''
                for (let i of txt) {
                    f += i
                }
                return f
            },
            canAfford() {
                let can = player[this.layer].buyables[12].gte(this.cost())
                return can
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(this.buyamt()))
                if (!false) {  
                    player[this.layer].points = decimalZero
                    player[this.layer].A = decimalZero
                    player[this.layer].buyables[11] = decimalZero
                    player[this.layer].buyables[12] = decimalZero
                }
            },
            bulk(){
                let bulk = decimalOne
                return bulk
            },
            buyamt(max=false){
                let amt = this.maxamt().sub(getBuyableAmount(this.layer, this.id))
                if(!max)amt = amt.min(this.bulk())
                return amt
            },
            freelvl(){
                let free = decimalZero
                return free
            },
            maxamt(){
                let base = this.base()
                let div = 10
                let exp = new Decimal(1.1)
                let amount = player.mini.buyables[12].sub(base).div(div).root(exp).ceil()
                if(player.mini.buyables[12].gte(layers.mini.buyables[13].cost(amount))) amount = amount.add(1)
                return amount
            },
            scstart(){
                let start = new Decimal(35)
                return start
            },
            effect(x) {
                let eff = x.times(this.effbase())
                if(eff.gte(this.scstart()))eff=eff.sub(this.scstart()).times(0.65).add(this.scstart())
                return eff.max(0)
            },
        },
    },
    update(diff){
        if(layers.mini.layerShown()&&!player.mini.unlocked)player.mini.unlocked = true
        layers.mini.A.update(diff)
    },
    passiveGeneration: new Decimal(1),
    layerShown(){return hasUpgrade('li', 15)}
})
