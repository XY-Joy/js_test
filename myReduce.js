
// 3. 手写数组reduce方法
function myReduce(arr, fn, initialValue) {
  let res = 0
  //2.判断有无初始值
  if (initialValue !== undefined) {
    //2.1存在 初始值
    res = initialValue
  }
  //1.遍历获取值
  for (let i = 0; i < arr.length; i++) {

    //2.2不存在 0为初始值
    res = fn(arr[i], res)
  }
  return res
}

// 导出以便测试
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { myReduce }
}