// 2. 手写数组filter方法  
function myFilter(arr, fn) {
  //1. 遍历
  const newArr = []
  for (const item of arr) {
    //2. 判断
    if (fn(item)) {
      newArr.push(item)
    }
  }
  //3. 返回新数组
  return newArr
}

// 缺失点：
// 未传递 index 和 array 参数给回调函数（原生 fn(item, index, arr)）
// 未处理稀疏数组（原生会跳过空槽）
// 未绑定 thisArg（原生可指定回调的 this 指向）

function myFilter(arr, fn, thisArg) {
  //1. 遍历
  const newArr = []
  // 稀疏数组中存在 “空槽”（比如 [1,,3] 中索引 1 是空槽），此时 i in arr 会返回 false。
  for (let i = 0; i < arr.length; i++) {
    // 应先检查是否为有效索引（空槽直接跳过），再执行回调，否则空槽会被传入回调（错误）。
    if (i in arr && fn.call(thisArg, arr[i], i, arr)) {
      newArr.push(arr[i])
    }
  }
  //3. 返回新数组
  return newArr
}

// 导出以便测试
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { myFilter }
}