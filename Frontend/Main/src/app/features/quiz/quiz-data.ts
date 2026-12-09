export type QuestionDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface QuizQuestion {
  difficulty: QuestionDifficulty;
  prompt: string;
  options: string[];
  answerIndex: number;
}

export interface QuizTopic {
  id: string;
  number: string;
  title: string;
  category: string;
  duration: string;
  questions: QuizQuestion[];
}

export const quizTopics: QuizTopic[] = [
  {
    id: 'circuit-analysis',
    number: '01',
    title: 'Circuit Analysis Essentials',
    category: 'Mathematics and General Engineering',
    duration: '15 min',
    questions: [
      {
        difficulty: 'Easy',
        prompt: 'A 12 V source is connected across a 4 ohm resistor. What current flows?',
        options: ['2 A', '3 A', '4 A', '48 A'],
        answerIndex: 1
      },
      {
        difficulty: 'Easy',
        prompt: 'What is the equivalent resistance of 3 ohm and 7 ohm resistors connected in series?',
        options: ['2.1 ohm', '4 ohm', '10 ohm', '21 ohm'],
        answerIndex: 2
      },
      {
        difficulty: 'Easy',
        prompt: 'A 2 ohm resistor carries 3 A. What is the voltage across it?',
        options: ['1.5 V', '5 V', '6 V', '9 V'],
        answerIndex: 2
      },
      {
        difficulty: 'Medium',
        prompt: 'What is the equivalent resistance of 6 ohm and 3 ohm resistors in parallel?',
        options: ['2 ohm', '3 ohm', '4.5 ohm', '9 ohm'],
        answerIndex: 0
      },
      {
        difficulty: 'Medium',
        prompt: 'A 10 ohm resistor has 20 V across it. How much power does it dissipate?',
        options: ['20 W', '30 W', '40 W', '200 W'],
        answerIndex: 2
      },
      {
        difficulty: 'Medium',
        prompt: 'At a node, 4 A and 1 A enter while 3 A leaves. How much additional current leaves?',
        options: ['1 A', '2 A', '3 A', '8 A'],
        answerIndex: 1
      },
      {
        difficulty: 'Medium',
        prompt: 'An 18 V source supplies a loop with voltage drops of 7 V and 5 V. What is the remaining drop?',
        options: ['4 V', '6 V', '8 V', '12 V'],
        answerIndex: 1
      },
      {
        difficulty: 'Hard',
        prompt: 'A 24 V source feeds 4 kohm and 8 kohm resistors in series. What is the voltage across the 8 kohm resistor?',
        options: ['8 V', '12 V', '16 V', '20 V'],
        answerIndex: 2
      },
      {
        difficulty: 'Hard',
        prompt: 'What is the time constant of a 100 kohm resistor connected to a 10 microfarad capacitor?',
        options: ['0.1 s', '1 s', '10 s', '100 s'],
        answerIndex: 1
      },
      {
        difficulty: 'Hard',
        prompt: 'A series RLC circuit has L = 10 mH and C = 100 microfarads. What is its resonant frequency?',
        options: ['15.9 Hz', '159 Hz', '1.59 kHz', '15.9 kHz'],
        answerIndex: 1
      }
    ]
  },
  {
    id: 'electronic-devices',
    number: '02',
    title: 'Electronic Devices and Circuits',
    category: 'Electronics Engineering',
    duration: '15 min',
    questions: [
      {
        difficulty: 'Easy',
        prompt: 'What is the typical forward voltage drop of a silicon diode at ordinary current?',
        options: ['0.1 V', '0.3 V', '0.7 V', '2.5 V'],
        answerIndex: 2
      },
      {
        difficulty: 'Easy',
        prompt: 'Which relationship describes the currents in a bipolar junction transistor?',
        options: ['IE = IC + IB', 'IC = IE + IB', 'IB = IE + IC', 'IE = IC - IB'],
        answerIndex: 0
      },
      {
        difficulty: 'Easy',
        prompt: 'For an NPN transistor operating in the active region, how are its two junctions biased?',
        options: [
          'Both forward biased',
          'Both reverse biased',
          'Base-emitter forward, base-collector reverse',
          'Base-emitter reverse, base-collector forward'
        ],
        answerIndex: 2
      },
      {
        difficulty: 'Medium',
        prompt: 'What is the approximate phase relationship between input and output in a common-emitter amplifier?',
        options: ['In phase', '90 degrees apart', '180 degrees apart', 'No output signal'],
        answerIndex: 2
      },
      {
        difficulty: 'Medium',
        prompt: 'A Zener diode is commonly used as a voltage reference when operated in which region?',
        options: ['Forward conduction', 'Reverse breakdown', 'Zero bias', 'Thermal cutoff'],
        answerIndex: 1
      },
      {
        difficulty: 'Medium',
        prompt: 'A 2 V LED is connected to a 12 V supply and should carry 20 mA. What series resistance is needed?',
        options: ['100 ohm', '250 ohm', '500 ohm', '600 ohm'],
        answerIndex: 2
      },
      {
        difficulty: 'Medium',
        prompt: 'In a full-wave bridge rectifier, how many diodes conduct during each half-cycle?',
        options: ['One', 'Two', 'Three', 'Four'],
        answerIndex: 1
      },
      {
        difficulty: 'Hard',
        prompt: 'A transistor has a current gain beta of 100 and a base current of 20 microamperes. Estimate its collector current.',
        options: ['0.2 mA', '2 mA', '20 mA', '200 mA'],
        answerIndex: 1
      },
      {
        difficulty: 'Hard',
        prompt: 'An ideal half-wave rectifier has an input peak voltage of 100 V. What is its average output voltage?',
        options: ['31.8 V', '50 V', '63.7 V', '100 V'],
        answerIndex: 0
      },
      {
        difficulty: 'Hard',
        prompt: 'A voltage-divider biased NPN has VCC = 15 V, RC = 2 kohm, RE = 1 kohm, and VB = 3 V. With VBE = 0.7 V and negligible base current, what is VCE?',
        options: ['2.3 V', '4.6 V', '8.1 V', '10.4 V'],
        answerIndex: 2
      }
    ]
  },
  {
    id: 'digital-systems',
    number: '03',
    title: 'Digital Systems and Logic Circuits',
    category: 'Electronics Engineering',
    duration: '15 min',
    questions: [
      {
        difficulty: 'Easy',
        prompt: 'When does a two-input AND gate produce logic 1?',
        options: ['When either input is 1', 'Only when both inputs are 1', 'Only when both inputs are 0', 'Whenever the inputs differ'],
        answerIndex: 1
      },
      {
        difficulty: 'Easy',
        prompt: 'What is the decimal value of the binary number 1010?',
        options: ['8', '10', '12', '14'],
        answerIndex: 1
      },
      {
        difficulty: 'Easy',
        prompt: 'What is the output of an XOR gate when both inputs are 1?',
        options: ['0', '1', 'Undefined', 'It alternates'],
        answerIndex: 0
      },
      {
        difficulty: 'Medium',
        prompt: 'What is the decimal value of the binary number 1101?',
        options: ['11', '12', '13', '14'],
        answerIndex: 2
      },
      {
        difficulty: 'Medium',
        prompt: 'For a two-input NAND gate, when is the output 0?',
        options: ['When both inputs are 0', 'When exactly one input is 1', 'When both inputs are 1', 'The output is always 1'],
        answerIndex: 2
      },
      {
        difficulty: 'Medium',
        prompt: 'When does a positive-edge-triggered D flip-flop sample its input?',
        options: ['At the falling clock edge', 'At the rising clock edge', 'Whenever reset is low', 'Continuously between clock edges'],
        answerIndex: 1
      },
      {
        difficulty: 'Medium',
        prompt: 'Simplify the Boolean expression A + A.B.',
        options: ['A', 'B', 'A.B', 'A + B'],
        answerIndex: 0
      },
      {
        difficulty: 'Hard',
        prompt: 'For three variables A, B, C with C as the least significant bit, simplify F(A,B,C) = sum m(1,3,5,7).',
        options: ['A', 'B', 'C', 'A.B'],
        answerIndex: 2
      },
      {
        difficulty: 'Hard',
        prompt: "What is the signed range of an 8-bit two's-complement number?",
        options: ['-127 to 128', '-128 to 127', '-255 to 255', '0 to 255'],
        answerIndex: 1
      },
      {
        difficulty: 'Hard',
        prompt: 'A 3-bit binary counter starts at 000 and counts upward. What state follows five clock pulses?',
        options: ['011', '100', '101', '110'],
        answerIndex: 2
      }
    ]
  },
  {
    id: 'communication-systems',
    number: '04',
    title: 'Communication Systems Fundamentals',
    category: 'Electronics Engineering',
    duration: '15 min',
    questions: [
      {
        difficulty: 'Easy',
        prompt: 'In conventional AM, which property of the carrier is varied by the message signal?',
        options: ['Amplitude', 'Frequency', 'Propagation speed', 'Polarization'],
        answerIndex: 0
      },
      {
        difficulty: 'Easy',
        prompt: 'What is the period of a 1 kHz sinusoidal signal?',
        options: ['0.1 ms', '1 ms', '10 ms', '100 ms'],
        answerIndex: 1
      },
      {
        difficulty: 'Easy',
        prompt: 'For an ideal FM signal, which carrier property remains constant?',
        options: ['Frequency', 'Amplitude', 'Phase', 'Wavelength'],
        answerIndex: 1
      },
      {
        difficulty: 'Medium',
        prompt: 'An AM wave has envelope maximum 9 V and minimum 3 V. What is its modulation index?',
        options: ['0.25', '0.5', '0.75', '2'],
        answerIndex: 1
      },
      {
        difficulty: 'Medium',
        prompt: 'How many quantization levels are available in an 8-bit PCM system?',
        options: ['8', '64', '128', '256'],
        answerIndex: 3
      },
      {
        difficulty: 'Medium',
        prompt: 'A 1 MHz AM carrier is modulated by a 5 kHz tone. Where are its two sidebands?',
        options: ['995 kHz and 1005 kHz', '1 kHz and 5 kHz', '995 MHz and 1005 MHz', '1 MHz and 5 MHz'],
        answerIndex: 0
      },
      {
        difficulty: 'Medium',
        prompt: 'What is the main purpose of a band-pass filter in a receiver?',
        options: ['Pass a selected frequency band and attenuate others', 'Convert AC to DC', 'Increase antenna height', 'Store sampled data'],
        answerIndex: 0
      },
      {
        difficulty: 'Hard',
        prompt: "Using Carson's rule, estimate the bandwidth for FM with peak deviation 5 kHz and highest modulating frequency 3 kHz.",
        options: ['8 kHz', '10 kHz', '16 kHz', '30 kHz'],
        answerIndex: 2
      },
      {
        difficulty: 'Hard',
        prompt: 'What bandwidth is required for conventional double-sideband AM when the highest message frequency is 4 kHz?',
        options: ['2 kHz', '4 kHz', '8 kHz', '12 kHz'],
        answerIndex: 2
      },
      {
        difficulty: 'Hard',
        prompt: 'An FM signal has a peak frequency deviation of 75 kHz and a modulating frequency of 15 kHz. What is its modulation index?',
        options: ['0.2', '3', '5', '90'],
        answerIndex: 2
      }
    ]
  },
  {
    id: 'electrical-engineering',
    number: '05',
    title: 'Electrical Engineering Principles',
    category: 'Electrical Engineering',
    duration: '15 min',
    questions: [
      {
        difficulty: 'Easy',
        prompt: 'A sinusoidal voltage has a peak value of 10 V. What is its RMS value?',
        options: ['5 V', '7.07 V', '10 V', '14.14 V'],
        answerIndex: 1
      },
      {
        difficulty: 'Easy',
        prompt: 'An ideal transformer has a primary-to-secondary turns ratio of 4:1 and a 240 V primary supply. What is the secondary voltage?',
        options: ['30 V', '60 V', '120 V', '960 V'],
        answerIndex: 1
      },
      {
        difficulty: 'Easy',
        prompt: 'A resistive load draws 2 A from a 120 V source. How much power does it consume?',
        options: ['60 W', '120 W', '240 W', '480 W'],
        answerIndex: 2
      },
      {
        difficulty: 'Medium',
        prompt: 'A balanced three-phase load uses 400 V line voltage, 10 A line current, and 0.8 power factor. What is its approximate real power?',
        options: ['2.77 kW', '5.54 kW', '8.00 kW', '13.86 kW'],
        answerIndex: 1
      },
      {
        difficulty: 'Medium',
        prompt: 'A balanced wye-connected system has 400 V line-to-line voltage. What is the approximate phase voltage?',
        options: ['133 V', '200 V', '231 V', '400 V'],
        answerIndex: 2
      },
      {
        difficulty: 'Medium',
        prompt: 'What is the power factor of an ideal purely inductive load?',
        options: ['0 leading', '0 lagging', '1', 'Undefined and unity'],
        answerIndex: 1
      },
      {
        difficulty: 'Medium',
        prompt: 'A 1 kW load operates for 3 hours. How much electrical energy does it use?',
        options: ['0.33 kWh', '3 kWh', '3000 kWh', '30 kWh'],
        answerIndex: 1
      },
      {
        difficulty: 'Hard',
        prompt: 'What is the synchronous speed of a 4-pole AC machine supplied at 60 Hz?',
        options: ['900 rpm', '1200 rpm', '1800 rpm', '3600 rpm'],
        answerIndex: 2
      },
      {
        difficulty: 'Hard',
        prompt: 'An induction motor has synchronous speed 1800 rpm and rotor speed 1746 rpm. What is its slip?',
        options: ['1.5%', '3%', '5.4%', '97%'],
        answerIndex: 1
      },
      {
        difficulty: 'Hard',
        prompt: 'A balanced delta-connected load has phase current 10 A. What is its line current?',
        options: ['5.77 A', '10 A', '17.32 A', '30 A'],
        answerIndex: 2
      }
    ]
  }
];
