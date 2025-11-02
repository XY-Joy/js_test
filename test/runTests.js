const assert = require('assert')
const { myMap } = require('../myMap')
const { myFilter } = require('../myFilter')
const { myReduce } = require('../myReduce')

function run() {
  try {
    // myMap - 基本行为
    assert.deepStrictEqual(myMap([1, 2, 3], x => x * 2), [2, 4, 6])
    // myMap - 空数组
    assert.deepStrictEqual(myMap([], x => x * 2), [])
    // myMap - 字符串映射
    assert.deepStrictEqual(myMap(['a', 'b'], s => s.toUpperCase()), ['A', 'B'])

    // myFilter - 基本行为
    assert.deepStrictEqual(myFilter([1, 2, 3, 4], x => x % 2 === 0), [2, 4])
    // myFilter - thisArg 绑定
    const ctx = { min: 3 }
    assert.deepStrictEqual(
      myFilter([1, 2, 3, 4, 5], function (x) {
        return x > this.min
      }, ctx),
      [4, 5]
    )
    // myFilter - 稀疏数组应跳过空槽（期望只调用两次回调）
    const sparse = [1, , 3]
    let calls = 0
    const filteredSparse = myFilter(sparse, function (x) {
      calls++
      return true
    })
    assert.strictEqual(calls, 2)
    assert.deepStrictEqual(filteredSparse, [1, 3])

    // myReduce - 按照标准 reduce 签名测试：(acc, cur) => acc + cur
    assert.strictEqual(myReduce([1, 2, 3], (acc, cur) => acc + cur, 0), 6)
    // myReduce - 无初始值时，acc 应取第一个元素
    assert.strictEqual(myReduce([1, 2, 3], (acc, cur) => acc + cur), 6)
    // myReduce - 空数组有初始值时返回初始值
    assert.strictEqual(myReduce([], (acc, cur) => acc + cur, 10), 10)
    // myReduce - 空数组无初始值时应抛出（标准行为）
    let threw = false
    try {
      myReduce([], (a, b) => a + b)
    } catch (e) {
      threw = true
    }
    assert.strictEqual(threw, true)

    console.log('所有测试通过 ✅')
  } catch (err) {
    console.error('测试失败 ❌')
    console.error(err && err.message ? err.message : err)
    process.exitCode = 1
  }
}

run()
