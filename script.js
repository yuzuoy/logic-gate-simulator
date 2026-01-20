function calculate() {
    let A = document.getElementById("inputA").checked ? 1 : 0;
    let B = document.getElementById("inputB").checked ? 1 : 0;
    let gate = document.getElementById("gate").value;
    let output;

    switch (gate) {
        case "AND":
            output = A & B;
            break;
        case "OR":
            output = A | B;
            break;
        case "NOT":
            output = A ? 0 : 1;
            break;
        case "NAND":
            output = (A & B) ? 0 : 1;
            break;
        case "NOR":
            output = (A | B) ? 0 : 1;
            break;
        case "XOR":
            output = A ^ B;
            break;
    }

    document.getElementById("output").innerText = output;
    generateExplanation(gate, A, B, output);
}

function generateExplanation(gate, A, B, output) {
    let text = `For ${gate} gate with inputs A=${A} and B=${B}, the output is ${output}. `;
    
    switch (gate) {
        case "AND":
            text += "AND gate outputs 1 only when both inputs are 1.";
            break;
        case "OR":
            text += "OR gate outputs 1 if at least one input is 1.";
            break;
        case "NOT":
            text += "NOT gate inverts the input.";
            break;
        case "NAND":
            text += "NAND is the inverse of AND gate.";
            break;
        case "NOR":
            text += "NOR is the inverse of OR gate.";
            break;
        case "XOR":
            text += "XOR outputs 1 when inputs are different.";
            break;
    }

    document.getElementById("explanation").innerText = text;
}