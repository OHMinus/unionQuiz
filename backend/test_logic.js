const logic = require('./logic');
const mockData = require('./mock_data.json');

console.log("Running logic tests...");

const results = logic.calculateUniversityScores(mockData);

console.log("Results:", JSON.stringify(results, null, 2));

// 検証
// University A: 2人
// 1人目: 3/3 正解
// 2人目: 2/3 正解 (Tokyo->Osaka 不正解)
// 合計正解数: 5, 合計問題数: 6 => 83.3%

// University B: 2人
// 1人目: 3/3
// 2人目: 3/3
// 合計: 6/6 => 100%

// University C: 1人
// 1人目: 1/3 (Tokyo正解, Banana不正解, 3不正解) => 33.3%

// University D: 1人
// 0/3 => 0%

const uniA = results.find(r => r.university === 'University A');
const uniB = results.find(r => r.university === 'University B');
const uniC = results.find(r => r.university === 'University C');
const uniD = results.find(r => r.university === 'University D');

let passed = true;

if (uniA.rate !== 83.3) { console.error(`Uni A failed: expected 83.3, got ${uniA.rate}`); passed = false; }
if (uniB.rate !== 100) { console.error(`Uni B failed: expected 100, got ${uniB.rate}`); passed = false; }
if (uniC.rate !== 33.3) { console.error(`Uni C failed: expected 33.3, got ${uniC.rate}`); passed = false; }
if (uniD.rate !== 0) { console.error(`Uni D failed: expected 0, got ${uniD.rate}`); passed = false; }

if (passed) {
    console.log("All tests passed!");
} else {
    console.error("Some tests failed.");
    process.exit(1);
}
