export const exams = [
  { value: 'data-analyst', label: 'Data Analyst' },
  { value: 'full-stack-developer', label: 'Full Stack Developer' },
  { value: 'ui-ux-designer', label: 'UI/UX Designer' },
  { value: 'cloud-engineer', label: 'Cloud Engineer' },
  { value: 'sat', label: 'SAT - Scholastic Assessment Test' },
  { value: 'gre', label: 'GRE - Graduate Record Examinations' },
  { value: 'gmat', label: 'GMAT - Graduate Management Admission Test' },
  { value: 'mcat', label: 'MCAT - Medical College Admission Test' },
  { value: 'lsat', label: 'LSAT - Law School Admission Test' },
  { value: 'pmp', label: 'PMP - Project Management Professional' },
  { value: 'cfa', label: 'CFA - Chartered Financial Analyst' },
  { value: 'jee-mains', label: 'JEE Mains' },
  { value: 'jee-advanced', label: 'JEE Advanced' },
  { value: '10th-board', label: '10th Board Exams' },
  { value: 'inter-public', label: 'Inter Public Exams' },
];

export const examQuestions: Record<string, { question: string, options: string[], answer: string }[]> = {
    'data-analyst': [
        {
            question: "What is the primary purpose of SQL in data analysis?",
            options: ["To create visualizations", "To query and manipulate data in a database", "To build machine learning models", "To write web scrapers"],
            answer: "To query and manipulate data in a database"
        },
        {
            question: "Which Python library is most commonly used for data manipulation and analysis?",
            options: ["TensorFlow", "Scrapy", "Pandas", "Django"],
            answer: "Pandas"
        }
    ],
    'full-stack-developer': [
        {
            question: "What is the difference between a `let` and `const` declaration in JavaScript?",
            options: ["`let` is function-scoped, `const` is block-scoped", "`let` can be reassigned, `const` cannot", "`const` is for constants, `let` is for variables", "They are interchangeable"],
            answer: "`let` can be reassigned, `const` cannot"
        },
        {
            question: "Which of the following is a popular backend framework for Node.js?",
            options: ["React", "Angular", "Express.js", "Vue.js"],
            answer: "Express.js"
        }
    ],
    'ui-ux-designer': [
        {
            question: "What is the main goal of user-centered design (UCD)?",
            options: ["To create the most aesthetically pleasing interface", "To develop the application as quickly as possible", "To focus on the user's needs and goals at every stage of design", "To prioritize business requirements over user feedback"],
            answer: "To focus on the user's needs and goals at every stage of design"
        },
        {
            question: "What is a wireframe in the context of UI/UX design?",
            options: ["A high-fidelity mockup with colors and images", "A basic visual guide to the structure and layout of a page", "A prototype that is ready for user testing", "The final version of the design"],
            answer: "A basic visual guide to the structure and layout of a page"
        }
    ],
    'cloud-engineer': [
         {
            question: "What does 'IaaS' stand for in cloud computing?",
            options: ["Internet as a Service", "Integration as a Service", "Infrastructure as a Service", "Intelligence as a Service"],
            answer: "Infrastructure as a Service"
        },
        {
            question: "Which AWS service is used for scalable object storage?",
            options: ["EC2", "S3", "Lambda", "RDS"],
            answer: "S3"
        }
    ],
    'sat': [
        { 
            question: "If 5x + 6 = 10, what is the value of 10x + 3?", 
            options: ["4", "9", "11", "34"],
            answer: "11" 
        },
        { 
            question: "Choose the word that best completes the sentence: The student was praised for his ___ work.", 
            options: ["lackadaisical", "meticulous", "erratic", "superficial"],
            answer: "meticulous" 
        },
    ],
    'gre': [
        { 
            question: "A certain jar contains 60 jelly beans — 22 white, 18 green, 11 yellow, 5 red, and 4 purple. If a jelly bean is to be chosen at random, what is the probability that the jelly bean will be neither red nor purple?", 
            options: ["0.09", "0.15", "0.51", "0.85"],
            answer: "0.85" 
        },
        { 
            question: "The words 'paucity' and 'surfeit' are:", 
            options: ["Synonyms", "Antonyms", "Homophones", "Neither"],
            answer: "Antonyms" 
        },
    ],
    'gmat': [
        { 
            question: "A certain company's profits increased by 10% from 2018 to 2019 and decreased by 5% from 2019 to 2020. What was the net percentage change in profits from 2018 to 2020?", 
            options: ["5% increase", "5% decrease", "4.5% increase", "4.5% decrease"],
            answer: "4.5% increase" 
        },
         { 
            question: "If a and b are positive integers, is the product ab a multiple of 4?",
            options: ["Statement (1) ALONE is sufficient", "Statement (2) ALONE is sufficient", "BOTH statements TOGETHER are sufficient", "EACH statement ALONE is sufficient"],
            answer: "This is a data sufficiency question. You would be given two statements to evaluate." 
        },
    ],
    'jee-mains': [
        { 
            question: "A block of mass 2 kg is pulled by a force F = 10 N on a smooth horizontal surface. Find its acceleration.", 
            options: ["2 m/s²", "5 m/s²", "10 m/s²", "20 m/s²"],
            answer: "5 m/s²" 
        },
        { 
            question: "What is the hybridization of carbon in methane (CH4)?", 
            options: ["sp", "sp2", "sp3", "sp3d"],
            answer: "sp3" 
        },
    ],
    'jee-advanced': [
        { 
            question: "Find the integral of sin(x) * e^x dx.", 
            options: ["0.5 * e^x * (sin(x) + cos(x)) + C", "e^x * (sin(x) - cos(x)) + C", "0.5 * e^x * (sin(x) - cos(x)) + C", "e^x * sin(x) + C"],
            answer: "0.5 * e^x * (sin(x) - cos(x)) + C" 
        },
        { 
            question: "A capacitor of capacitance C is charged to a potential V. It is then connected to an inductor of inductance L. Find the maximum current in the circuit.", 
            options: ["V * (C/L)", "V * sqrt(L/C)", "V / sqrt(LC)", "V * sqrt(C/L)"],
            answer: "V * sqrt(C/L)" 
        },
    ],
    '10th-board': [
        { 
            question: "What is the chemical formula for common salt?", 
            options: ["H2O", "CO2", "NaCl", "HCl"],
            answer: "NaCl" 
        },
        { 
            question: "In which year did the Jallianwala Bagh massacre take place?", 
            options: ["1915", "1919", "1921", "1947"],
            answer: "1919" 
        },
    ],
    'inter-public': [
        { 
            question: "The law of demand implies that, other things remaining the same:", 
            options: ["as the price of a good rises, the demand for it will rise", "as the price of a good rises, the demand for it will fall", "as income rises, the quantity demanded will rise", "as the price of a good falls, the demand for it will fall"],
            answer: "as the price of a good rises, the demand for it will fall" 
        },
        { 
            question: "Which of these is NOT a primary function of the Reserve Bank of India (RBI)?", 
            options: ["Issuing currency", "Banker to the government", "Providing direct loans to the public", "Controller of credit"],
            answer: "Providing direct loans to the public" 
        },
    ]
};
