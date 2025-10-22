class Perceptron {
    weights: number[];
    bias: number;

    constructor (readonly inputSize: number) {
        this.weights = Array(inputSize).fill(0).map(() => Math.random() * 0.2 - 0.1);
        this.bias = Math.random() * 0.2 - 0.1;
    }

    predict (input: number[]) {
        let sum = 0;
        for (let i = 0; i < this.inputSize; i++) {
            sum += this.weights[i] * input[i];
        }
        sum += this.bias;
        return sum >= 0 ? 1 : 0;
    }

    train (input: number[], output: number) {
        const prediction = this.predict(input);
        const error = output - prediction;
        for (let i = 0; i < this.inputSize; i++) {
            this.weights[i] += 0.1 * error * input[i];
        }
        this.bias += 0.1 * error;
    }
}

const perceptron = new Perceptron(2);

const trainingData = [
    { input: [0,0], output: 0 },
    { input: [0,1], output: 0 },
    { input: [1,0], output: 0 },
    { input: [1,1], output: 1 },
];

let epoch = 1;
while (epoch < 10) {
    for (const data of trainingData) {
        perceptron.train(data.input, data.output);
    }
    epoch++;
}

for (const data of trainingData) {
    console.log(data.input, perceptron.predict(data.input));
}
