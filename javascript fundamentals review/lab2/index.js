function largestOfAll(arr){
  const arrMax = [];
  for(const r of arr){
    arrMax.push(Math.max(...r));
  }
  return arrMax;
}