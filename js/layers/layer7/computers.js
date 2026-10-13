addLayer("co", {
  name: "Computers", // This is optional, only used in a few places, If absent it just uses the layer id.
  symbol: "CO", // This appears on the layer's node. Default is the id with the first letter capitalized
  position: 2, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
  startData() {
    return {
      unlocked: false,
      points: new Decimal(0),
      canReset1: true,
      computerMultiplier() {
        if (player.co.points.gte(1))
          return new Decimal(1e40).add(player.co.points.mul(1e40));
        else return new Decimal(1);
      },
    };
  },
  color: "#8f4a0a",

  nodeStyle() {
    if (tmp.co.canReset || player.co.unlocked) {
      return {
        "background-image":
          "linear-gradient(90deg,rgb(194, 89, 40) 0%, rgb(255, 207, 51) 50%, rgb(148, 42, 0) 100%)",
        "background-size": "150px 800%",
        "background-position": "40% 50%",
        animation: "rippleMove 2s ease infinite",
      };
    } else return {};
  },
  requires: new Decimal(1e11), // Can be a function that takes requirement increases into account
  resource: "Computers", // Name of prestige currency
  baseResource: "Volts", // Name of resource prestige is based on
  baseAmount() {
    return player.vo.points;
  }, // Get the current amount of baseResource
  type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
  doReset(reset) {
    let keep = [];

    if (layers[reset].row > this.row) {
      layerDataReset("co", keep);
    }
  },
  update() {},

  exponent: 2, // Prestige currency exponent
  gainMult() {
    // Calculate the multiplier for main currency from bonuses
    mult = new Decimal(1);

    return mult;
  },
  gainExp() {
    // Calculate the exponent on main currency from bonuses
    return new Decimal(1);
  },

  row: 6, // Row the layer is in on the tree (0 is the first row)
  branches: ["vo"],
  hotkeys: [
    {
      key: "Shift + O",
      description: "Shift + O: for Computers",
      onPress() {
        if (canReset(this.layer)) doReset(this.layer);
      },
    },
  ],
  layerShown() {
    return player.vo.unlocked;
  },
  clickables: {
    11: {
      title: "1 Volt",
      canClick() {
        return hasMilestone("co", 2);
      },
      onClick() {
        if (
          confirm("Notice: This will override current Volt amount, beware") ==
          true
        ) {
          player.vo.points = new Decimal(1);
        } else return null;
      },
    },
  },
  milestones: {
    1: {
      requirementDescription: "Angstroms of Increment",
      effectDescription:
        "You now have computers to compute particle gain... and other possibilities.",
      done() {
        return player.co.points.gte(1);
      },
    },
    2: {
      requirementDescription: "1 Computer",
      effectDescription:
        "Double Volt Gain, also unlock a button to get 1 Volt, passively generate axioms.",
      done() {
        return player.co.points.gte(1);
      },
    },
    3: {
      requirementDescription: "2 Computers",
      effectDescription:
        "Double the effects of the first row of Volt buyables, double volt gain.",
      done() {
        return player.co.points.gte(2);
      },
    },
    4: {
      requirementDescription: "3 Computers",
      effectDescription: " double effects of first two buyables on second row",
      done() {
        return player.co.points.gte(3);
      },
    },
  },
  tabFormat: {
    "The Emergent Era": {
      content: [
        [
          "main-display",
          function () {
            return "main-display";
          },
          { "font-family": "Times New Roman" },
        ],
        "blank",
        [
          "prestige-button",
          function () {
            return "prestige-button";
          },
          {
            "border-radius": "0px",
            "font-family": "Times New Roman",

            "font-size": "17.5px",
          },
        ],
        "blank",
        [
          "display-text",
          function () {
            return (
              "You have " +
              format(player.co.points) +
              " Computers | Currently boosting particle gain by: " +
              format(player.co.computerMultiplier()) +
              "x"
            );
          },
        ],
        "blank",
        "clickables",
        "blank",
        "blank",
        "milestones",
      ],
    },
  },
});
