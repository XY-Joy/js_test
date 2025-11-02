// 实现数组map功能
function myMap(arr, fn) {
  // 1. 遍历
  const newArr = []
  for (const item of arr) {
    // 2. 进行操作
    newArr.push(fn(item))
  }
  // 3. 返回新数组
  return newArr

}

// 导出以便测试
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { myMap }
}
