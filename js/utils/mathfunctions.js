// Many math things for experimentation and convenience

// conditional determines wether or not to even use the function
// equation is the equation
// operation as a string "**", "+" etc
// quantity as whatever you want to operate equation by
// type, decimal or number, as "strings"
// conditional2, floor or not floor, true or false

function math(conditional, equation, operation, quantity, type, conditional2) {
  if (conditional) {
    if (type == "decimal") {
      if (operation == "+") {
        return cFloor((equation = equation.add(quantity)), conditional2, type);
      }
      if (operation == "-") {
        return cFloor((equation = equation.sub(quantity)), conditional2, type);
      }
      if (operation == "*" || operation == "x") {
        return cFloor((equation = equation.mul(quantity)), conditional2, type);
      }
      if (operation == "/") {
        return cFloor((equation = equation.div(quantity)), conditional2, type);
      }
      if (operation == "**" || "exp") {
        return cFloor((equation = equation.exp(quantity)), conditional2, type);
      }
      if (operation == "log") {
        return cFloor(
          (equation = Decimal.log(equation, quantity)),
          conditional2,
          type,
        );
      }
      if (operation == "ln") {
        return cFloor((equation = Decimal.ln(equation)), conditional2, type);
      }
    } else {
      if (operation == "+") {
        return cFloor(equation + quantity, conditional2, type);
      }
      if (operation == "-") {
        return cFloor(equation - quantity, conditional2, type);
      }
      if (operation == "*" || operation == "x") {
        return cFloor(equation * quantity, conditional2, type);
      }
      if (operation == "/") {
        return cFloor(equation / quantity, conditional2, type);
      }
      if (operation == "**" || "exp") {
        return cFloor(equation ** quantity, conditional2, type);
      }
      if (operation == "log") {
        return cFloor(
          Math.log(equation) / Math.log(quantity),
          conditional2,
          type,
        );
      }
      if (operation == "ln") {
        return cFloor(Decimal.log(equation), conditional2, type);
      }
    }
  }
  return equation;
}

function cFloor(equation, conditional, type) {
  if (conditional) {
    if (type == "decimal") {
      return Decimal.floor(equation);
    } else {
      return Math.floor(equation);
    }
  }
  return equation;
}
