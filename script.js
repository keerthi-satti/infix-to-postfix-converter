let tokens = [];
let index = 0;
let stack = [];
let output = [];

const operators = new Set(["+", "-", "*", "/", "^"]);
const precedence = {
    "+": 1,
    "-": 1,
    "*": 2,
    "/": 2,
    "^": 3
};

function start() {
    const input = document.getElementById("infixInput").value.trim();

    if (input === "") {
        updateUI("-", "Error occurred", "-", 
            "Error: Expression cannot be empty.");
        return;
    }

    tokens = input.split(/\s+/);
    index = 0;
    stack = [];
    output = [];

    updateUI("-", "Started conversion", "-", 
        "Infix to postfix conversion has started. Tokens will be processed one by one.");
}

function nextStep() {
    if (index >= tokens.length) {
        while (stack.length > 0) {
            const top = stack.pop();
            if (top === "(") {
                updateUI("-", "Error occurred", "-", 
                    "Error: Mismatched parentheses detected.");
                return;
            }
            output.push(top);
        }

        updateUI("-", "Conversion complete", output.join(" "),
            "All tokens processed. Remaining operators popped from stack. Final postfix expression obtained.");
        return;
    }

    const token = tokens[index];
    document.getElementById("currentToken").textContent = token;

    /* ---------- Operand ---------- */
    if (/^-?\d+$/.test(token)) {
        output.push(token);

        updateUI(
            token,
            "Operand added to output",
            output.join(" "),
            `Operand '${token}' is encountered. Operands are directly added to the postfix output.`
        );
    }

    /* ---------- Left Parenthesis ---------- */
    else if (token === "(") {
        stack.push(token);

        updateUI(
            token,
            "Left parenthesis pushed",
            output.join(" "),
            "Left parenthesis '(' is pushed onto the stack to mark a new sub-expression."
        );
    }

    /* ---------- Right Parenthesis ---------- */
    else if (token === ")") {
        while (stack.length > 0 && stack[stack.length - 1] !== "(") {
            output.push(stack.pop());
        }

        if (stack.length === 0) {
            updateUI(
                token,
                "Error occurred",
                "-",
                "Error: Closing parenthesis ')' found without a matching opening parenthesis."
            );
            index = tokens.length;
            return;
        }

        stack.pop();

        updateUI(
            token,
            "Parentheses resolved",
            output.join(" "),
            "Right parenthesis ')' encountered. Operators are popped from the stack until '(' is removed."
        );
    }

    /* ---------- Operator ---------- */
    else if (operators.has(token)) {
        while (
            stack.length > 0 &&
            operators.has(stack[stack.length - 1]) &&
            (
                precedence[stack[stack.length - 1]] > precedence[token] ||
                (precedence[stack[stack.length - 1]] === precedence[token] && token !== "^")
            )
        ) {
            output.push(stack.pop());
        }

        stack.push(token);

        updateUI(
            token,
            "Operator processed",
            output.join(" "),
            `Operator '${token}' is encountered. Operators with higher or equal precedence are popped from the stack to the output, then '${token}' is pushed onto the stack.`
        );
    }

    /* ---------- Invalid Token ---------- */
    else {
        updateUI(
            token,
            "Error occurred",
            "-",
            "Error: Invalid symbol encountered. Only numbers, operators, and parentheses are allowed."
        );
        index = tokens.length;
        return;
    }

    index++;
}

function updateUI(token, action, result, explanation) {
    document.getElementById("actionBox").textContent = action;
    document.getElementById("outputBox").textContent = result || "-";

    const stackView = document.getElementById("stackView");
    stackView.innerHTML = "";

    for (let i = stack.length - 1; i >= 0; i--) {
        const li = document.createElement("li");
        li.textContent = stack[i];
        stackView.appendChild(li);
    }

    const explanationEl = document.getElementById("explanationText");
    explanationEl.textContent = explanation;
    explanationEl.className = explanation.startsWith("Error") ? "error" : "";
}

function reset() {
    tokens = [];
    index = 0;
    stack = [];
    output = [];

    document.getElementById("currentToken").textContent = "-";
    document.getElementById("actionBox").textContent = "-";
    document.getElementById("outputBox").textContent = "-";
    document.getElementById("stackView").innerHTML = "";
    document.getElementById("explanationText").textContent = "-";
    document.getElementById("explanationText").className = "";
}
