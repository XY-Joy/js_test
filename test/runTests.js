const assert = require('assert')
const { myMap } = require('../myMap')
const { myFilter } = require('../myFilter')
const { myReduce } = require('../myReduce')

function run() {
  try {
    // myMap
    assert.deepStrictEqual(myMap([1, 2, 3], x => x * 2), [2, 4, 6])

    // myFilter
    assert.deepStrictEqual(myFilter([1, 2, 3, 4], x => x % 2 === 0), [2, 4])

    // myReduce - 按照标准 reduce 签名测试：(acc, cur) => acc + cur
    const sum = myReduce([1, 2, 3], (acc, cur) => acc + cur, 0)
    assert.strictEqual(sum, 6)

    console.log('所有测试通过 ✅')
  } catch (err) {
    console.error('测试失败 ❌')
    console.error(err && err.message ? err.message : err)
    process.exitCode = 1
  }
}

run()
