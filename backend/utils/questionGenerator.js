// Math question generator for various categories

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function generateAlgebraQuestion() {
  const a = getRandomInt(2, 15);
  const b = getRandomInt(1, 20);
  const x = getRandomInt(2, 10);
  const result = a * x + b;
  
  const questionText = `Solve for x: ${a}x + ${b} = ${result}`;
  const correctAnswer = x.toString();
  
  // Generate wrong options
  const options = [
    correctAnswer,
    (x + 1).toString(),
    (x - 1).toString(),
    (x + 2).toString()
  ];
  
  return {
    category: 'algebra',
    difficulty: 'easy',
    questionText,
    type: 'mcq',
    options: shuffleArray(options),
    correctAnswer,
    explanation: `${a}x = ${result} - ${b} = ${result - b}, so x = ${result - b}/${a} = ${x}`
  };
}

function generateQuadraticQuestion() {
  const a = getRandomInt(1, 3);
  const b = getRandomInt(-10, 10);
  const c = getRandomInt(-20, 20);
  
  // Calculate discriminant
  const discriminant = b * b - 4 * a * c;
  
  let questionText, correctAnswer, explanation, type;
  
  if (discriminant >= 0) {
    const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
    
    questionText = `Find the sum of the roots of the equation: ${a}x² ${b >= 0 ? '+' : ''}${b}x ${c >= 0 ? '+' : ''}${c} = 0`;
    correctAnswer = (x1 + x2).toFixed(2);
    explanation = `Sum of roots = -b/a = ${-b}/${a} = ${correctAnswer}`;
    type = 'input';
  } else {
    questionText = `How many real roots does the equation ${a}x² ${b >= 0 ? '+' : ''}${b}x ${c >= 0 ? '+' : ''}${c} = 0 have?`;
    correctAnswer = '0';
    explanation = `Discriminant = ${b}² - 4(${a})(${c}) = ${discriminant} < 0, so no real roots`;
    type = 'mcq';
  }
  
  const options = type === 'mcq' ? ['0', '1', '2', 'Infinite'] : null;
  
  return {
    category: 'quadratics',
    difficulty: 'medium',
    questionText,
    type,
    options: options ? shuffleArray(options) : undefined,
    correctAnswer,
    explanation
  };
}

function generateTriangleQuestion() {
  const a = getRandomInt(3, 10);
  const b = getRandomInt(3, 10);
  const c = Math.sqrt(a * a + b * b).toFixed(2);
  
  const questionText = `A right triangle has legs of length ${a} and ${b}. What is the length of the hypotenuse? (Round to 2 decimal places)`;
  const correctAnswer = c;
  
  const options = [
    correctAnswer,
    (parseFloat(c) + 1).toFixed(2),
    (parseFloat(c) - 1).toFixed(2),
    (a + b).toFixed(2)
  ];
  
  return {
    category: 'triangles',
    difficulty: 'easy',
    questionText,
    type: 'mcq',
    options: shuffleArray(options),
    correctAnswer,
    explanation: `Using Pythagorean theorem: c² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${a*a + b*b}, so c = ${c}`
  };
}

function generateAreaQuestion() {
  const shape = ['circle', 'rectangle', 'triangle'][getRandomInt(0, 2)];
  
  if (shape === 'circle') {
    const r = getRandomInt(3, 15);
    const area = (Math.PI * r * r).toFixed(2);
    
    return {
      category: 'area',
      difficulty: 'easy',
      questionText: `What is the area of a circle with radius ${r}? (Use π ≈ 3.14, round to 2 decimal places)`,
      type: 'input',
      correctAnswer: area,
      explanation: `Area = πr² = 3.14 × ${r}² = ${area}`
    };
  } else if (shape === 'rectangle') {
    const l = getRandomInt(5, 20);
    const w = getRandomInt(3, 15);
    const area = l * w;
    
    return {
      category: 'area',
      difficulty: 'easy',
      questionText: `What is the area of a rectangle with length ${l} and width ${w}?`,
      type: 'input',
      correctAnswer: area.toString(),
      explanation: `Area = length × width = ${l} × ${w} = ${area}`
    };
  } else {
    const base = getRandomInt(4, 15);
    const height = getRandomInt(3, 12);
    const area = (base * height / 2).toFixed(1);
    
    const options = [
      area,
      (parseFloat(area) + 2).toFixed(1),
      (parseFloat(area) - 2).toFixed(1),
      (base * height).toFixed(1)
    ];
    
    return {
      category: 'area',
      difficulty: 'easy',
      questionText: `What is the area of a triangle with base ${base} and height ${height}?`,
      type: 'mcq',
      options: shuffleArray(options),
      correctAnswer: area,
      explanation: `Area = (base × height) / 2 = (${base} × ${height}) / 2 = ${area}`
    };
  }
}

function generateVolumeQuestion() {
  const shape = ['cube', 'sphere', 'cylinder'][getRandomInt(0, 2)];
  
  if (shape === 'cube') {
    const side = getRandomInt(3, 10);
    const volume = side * side * side;
    
    const options = [
      volume.toString(),
      (volume + 10).toString(),
      (volume - 10).toString(),
      (side * side).toString()
    ];
    
    return {
      category: 'volume',
      difficulty: 'easy',
      questionText: `What is the volume of a cube with side length ${side}?`,
      type: 'mcq',
      options: shuffleArray(options),
      correctAnswer: volume.toString(),
      explanation: `Volume = side³ = ${side}³ = ${volume}`
    };
  } else if (shape === 'sphere') {
    const r = getRandomInt(3, 8);
    const volume = ((4/3) * Math.PI * r * r * r).toFixed(2);
    
    return {
      category: 'volume',
      difficulty: 'medium',
      questionText: `What is the volume of a sphere with radius ${r}? (Use π ≈ 3.14, round to 2 decimal places)`,
      type: 'input',
      correctAnswer: volume,
      explanation: `Volume = (4/3)πr³ = (4/3) × 3.14 × ${r}³ = ${volume}`
    };
  } else {
    const r = getRandomInt(2, 8);
    const h = getRandomInt(5, 15);
    const volume = (Math.PI * r * r * h).toFixed(2);
    
    return {
      category: 'volume',
      difficulty: 'medium',
      questionText: `What is the volume of a cylinder with radius ${r} and height ${h}? (Use π ≈ 3.14, round to 2 decimal places)`,
      type: 'input',
      correctAnswer: volume,
      explanation: `Volume = πr²h = 3.14 × ${r}² × ${h} = ${volume}`
    };
  }
}

function generateDailyQuestion() {
  const generators = [
    generateAlgebraQuestion,
    generateQuadraticQuestion,
    generateTriangleQuestion,
    generateAreaQuestion,
    generateVolumeQuestion
  ];
  
  const randomGenerator = generators[getRandomInt(0, generators.length - 1)];
  return randomGenerator();
}

module.exports = {
  generateDailyQuestion,
  generateAlgebraQuestion,
  generateQuadraticQuestion,
  generateTriangleQuestion,
  generateAreaQuestion,
  generateVolumeQuestion
};

