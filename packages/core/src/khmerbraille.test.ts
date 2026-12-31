/**
 * Regression examples for the current converter. A Khmer Braille reader
 * should still check the mappings against the chart before embossing.
 * Run with npm run test:braille from the repository root.
 */
import { brfToUnicodeBraille, khmerToBraille, khmerToBrf } from './khmerbraille'

// A space in BRF becomes the blank Braille cell (U+2800) on display.
const cases: [name: string, text: string, brf: string, dots: string][] = [
  ['empty input', '', '', ''],
  ['ka, kha and voiced ko', 'កខគ', 'gk,g', '⠛⠅⠠⠛'],
  ['one number sign for a run of Khmer digits', '០១២៣៤៥៦៧៨៩', '#jabcdefghi', '⠼⠚⠁⠃⠉⠙⠑⠋⠛⠓⠊'],
  ['mixed digits and a new number after a space', '1២3 ៤', '#abc #d', '⠼⠁⠃⠉\u2800⠼⠙'],
  ['pre-base vowel before a voiced consonant', 'គេ', 'f,g', '⠋⠠⠛'],
  ['vowels stay inside their own syllable', 'កខែកៃកើ', 'g<kig%g', '⠛⠣⠅⠊⠛⠩⠛'],
  ['ordinary coeng stays between consonants', 'ក្ល', 'gv,l', '⠛⠧⠠⠇'],
  ['coeng-ro precedes the base', 'ក្រ', 'vrg', '⠧⠗⠛'],
  ['pre-base vowel before coeng-ro', 'ក្រេ', 'fvrg', '⠋⠧⠗⠛'],
  ['composite vowel ោះ', 'កោះ', 'g!', '⠛⠮'],
  ['composite vowel ុះ', 'កុះ', 'gx', '⠛⠭'],
  ['composite after vowel reordering', 'កេះ', 'gu', '⠛⠥'],
  ['composite vowel ុំ', 'កុំ', 'g$', '⠛⠫'],
  ['composite vowel ាំ', 'កាំ', 'gz', '⠛⠵'],
  ['word boundary and line layout', 'ក\u200bខ\r\n\tគ', 'g k\r\n\t,g', '⠛\u2800⠅\r\n\t⠠⠛'],
  ['Latin words in Khmer text', 'ក AI Ab', 'g ,,ai ,ab', '⠛\u2800⠠⠠⠁⠊\u2800⠠⠁⠃'],
  ['short sentence', 'ខ្ញុំរៀន។', 'kv,?$r(,n=', '⠅⠧⠠⠹⠫⠗⠷⠠⠝⠿'],
]

function check(name: string, actual: string, expected: string): void {
  if (actual !== expected) {
    throw new Error(name + ' expected ' + JSON.stringify(expected) + ', got ' + JSON.stringify(actual))
  }
}

for (const [name, text, brf, dots] of cases) {
  check(name + ' (Khmer to BRF)', khmerToBrf(text), brf)
  check(name + ' (BRF to dots)', brfToUnicodeBraille(brf), dots)
  check(name + ' (Khmer to dots)', khmerToBraille(text), dots)
}
console.log(`Passed ${cases.length} Khmer Braille examples`)
