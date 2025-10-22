function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

function dsigmoid(y) {
  return y * (1 - y);
}

function randWeight() {
  return Math.random() * 2 - 1;
}

class MLP {
  constructor(inputSize, hiddenSize, outputSize, learningRate = 0.1) {
    this.inputSize = inputSize;
    this.hiddenSize = hiddenSize;
    this.outputSize = outputSize;
    this.learningRate = learningRate;

    // Pesos
    this.weightsIH = Array.from({ length: hiddenSize }, () => Array.from({ length: inputSize }, randWeight));
    this.biasH = Array.from({ length: hiddenSize }, randWeight);
    this.weightsHO = Array.from({ length: outputSize }, () => Array.from({ length: hiddenSize }, randWeight));
    this.biasO = Array.from({ length: outputSize }, randWeight);
  }

  predict(input) {
    // Camada oculta
    this.hidden = [];
    for (let i = 0; i < this.hiddenSize; i++) {
      let sum = 0;
      for (let j = 0; j < this.inputSize; j++) {
        sum += this.weightsIH[i][j] * input[j];
      }
      sum += this.biasH[i];
      this.hidden[i] = sigmoid(sum);
    }

    // Saída
    this.output = [];
    for (let i = 0; i < this.outputSize; i++) {
      let sum = 0;
      for (let j = 0; j < this.hiddenSize; j++) {
        sum += this.weightsHO[i][j] * this.hidden[j];
      }
      sum += this.biasO[i];
      this.output[i] = sigmoid(sum);
    }

    return this.output;
  }

  train(input, target) {
    this.predict(input);

    // Cálculo do erro de saída
    const outputErrors = [];
    for (let i = 0; i < this.outputSize; i++) {
      outputErrors[i] = target[i] - this.output[i];
    }

    // Gradientes de saída
    const outputGradients = [];
    for (let i = 0; i < this.outputSize; i++) {
      outputGradients[i] = dsigmoid(this.output[i]) * outputErrors[i] * this.learningRate;
    }

    // Atualizar pesos HO e biasO
    for (let i = 0; i < this.outputSize; i++) {
      for (let j = 0; j < this.hiddenSize; j++) {
        this.weightsHO[i][j] += outputGradients[i] * this.hidden[j];
      }
      this.biasO[i] += outputGradients[i];
    }

    // Cálculo do erro da camada oculta
    const hiddenErrors = [];
    for (let i = 0; i < this.hiddenSize; i++) {
      let sum = 0;
      for (let j = 0; j < this.outputSize; j++) {
        sum += this.weightsHO[j][i] * outputGradients[j];
      }
      hiddenErrors[i] = sum;
    }

    // Gradientes da camada oculta
    const hiddenGradients = [];
    for (let i = 0; i < this.hiddenSize; i++) {
      hiddenGradients[i] = dsigmoid(this.hidden[i]) * hiddenErrors[i] * this.learningRate;
    }

    // Atualizar pesos IH e biasH
    for (let i = 0; i < this.hiddenSize; i++) {
      for (let j = 0; j < this.inputSize; j++) {
        this.weightsIH[i][j] += hiddenGradients[i] * input[j];
      }
      this.biasH[i] += hiddenGradients[i];
    }
  }
}

function toBinary(n) {
  return n.toString(2).padStart(4, '0').split('').map(Number);
}

const digits = {
  0: [
    0,1,1,0,
    1,0,0,1,
    1,0,0,1,
    1,0,0,1,
    0,1,1,0
  ],
  1: [
    0,0,1,0,
    0,1,1,0,
    0,0,1,0,
    0,0,1,0,
    0,1,1,1
  ],
  2: [
    0,1,1,0,
    1,0,0,1,
    0,0,1,0,
    0,1,0,0,
    1,1,1,1
  ],
  3: [
    1,1,1,0,
    0,0,0,1,
    0,1,1,0,
    0,0,0,1,
    1,1,1,0
  ],
  4: [
    0,0,1,0,
    0,1,1,0,
    1,0,1,0,
    1,1,1,1,
    0,0,1,0
  ],
  5: [
    1,1,1,1,
    1,0,0,0,
    1,1,1,0,
    0,0,0,1,
    1,1,1,0
  ],
  6: [
    0,1,1,1,
    1,0,0,0,
    1,1,1,0,
    1,0,0,1,
    0,1,1,0
  ],
  7: [
    1,1,1,1,
    0,0,0,1,
    0,0,1,0,
    0,1,0,0,
    0,1,0,0
  ],
  8: [
    0,1,1,0,
    1,0,0,1,
    0,1,1,0,
    1,0,0,1,
    0,1,1,0
  ],
  9: [
    0,1,1,0,
    1,0,0,1,
    0,1,1,1,
    0,0,0,1,
    1,1,1,0
  ]
};

const trainingData = [];
for (let i = 0; i <= 9; i++) {
  trainingData.push({ input: digits[i], output: toBinary(i) });
}

const mlp = new MLP(20, 20, 4, 0.2);

for (let epoch = 0; epoch < 5000; epoch++) {
  for (const data of trainingData) {
    mlp.train(data.input, data.output);
  }
  if (epoch % 500 === 0) console.log("Epoch:", epoch);
}

// Teste com entradas limpas
for (let i = 0; i <= 9; i++) {
  const output = mlp.predict(digits[i]);
  console.log(`Expected: ${toBinary(i).join('')} | Predicted: ${output.map(v => (v > 0.5 ? 1 : 0)).join('')}`);
}

const _1 = [
    0,0,1,0,
    0,0,1,0,
    0,0,1,0,
    0,0,1,0,
    0,0,1,0
];
console.log(mlp.predict(_1).map(v => (v > 0.5 ? 1 : 0)).join(''));

const _7 = [
    0,0,1,1,
    0,0,0,1,
    0,0,1,0,
    0,1,0,0,
    1,0,0,0
];
console.log(mlp.predict(_7).map(v => (v > 0.5 ? 1 : 0)).join(''));

const __8 = [
    0,1,1,0,
    1,0,0,1,
    1,1,1,1,
    1,0,0,1,
    0,1,1,0
];
console.log(mlp.predict(__8).map(v => (v > 0.5 ? 1 : 0)).join(''));

const _9 = [
    0,1,1,1,
    1,0,0,1,
    0,1,0,1,
    0,0,0,1,
    0,1,1,0
];
console.log(mlp.predict(_9).map(v => (v > 0.5 ? 1 : 0)).join(''));
