// 4. 反转字符串
function reverseString(str) {
  // 1. 拿到单个字符 --》 数组
  // split() 方法接受一个模式，通过搜索模式将字符串分割成一个有序的子串列表，
  // 将这些子串放入一个数组，并返回该数组。
  const arr = str.split('')
  // 2.反转数组
  for (let i = 0, j = arr.length - 1; i < j; i++, j--) {
    const temp = arr[i]
    arr[i] = arr[j]
    arr[j] = temp
  }
  // 3. 数组转字符串
  // join() 方法将一个数组（或类数组对象）的所有元素连接成一个字符串并返回这个字符串。
  return arr.join('')
}
// 导出以便测试
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { reverseString }
}