const lunches = [];

function addLunchToEnd(arr,str){
  arr.push(str);
  console.log(str+" added to the end of the lunch menu.");
  return arr;
}
function addLunchToStart(arr,str){
  arr.unshift(str);
  console.log(str+" added to the start of the lunch menu.");
  return arr;
}
function removeLastLunch(arr){
  const last = arr.pop();
  if(last){
    console.log(last+" removed from the end of the lunch menu.");
  }else{
    console.log("No lunches to remove.");
  }
  return arr;
}

function removeFirstLunch(arr){
  const first = arr.shift();
  if(first){
    console.log(first+" removed from the start of the lunch menu.");
  }else{
    console.log("No lunches to remove.");
  }
  return arr;
}
function getRandomLunch(arr){
  const rand = arr[Math.floor(Math.random()*arr.length)];
  if(rand){
    console.log("Randomly selected lunch: "+rand);
  }else{
    console.log("No lunches available.");
  }
}
function showLunchMenu(arr){
  if(arr.length > 0){
    console.log("Menu items: "+arr.join(", "));
  }else{
    console.log("The menu is empty.");
  }
}