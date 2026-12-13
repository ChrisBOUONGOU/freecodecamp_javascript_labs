const names = ["Hole-in-one!", "Eagle", "Birdie", "Par", "Bogey", "Double Bogey", "Go Home!"];

function golfScore(par,strokes){
  let str = "";
  if(par >= 0 && strokes == 1){
      str = "Hole-in-one!";
  }else if(strokes <= par - 2){
      str = "Eagle";
  }else if(strokes == par - 1){
      str = "Birdie";
  }else if(strokes == par){
      str = "Par";
  }else if(strokes == par+1){
      str = "Bogey";
  }else if(strokes == par+2){
      str = "Double Bogey";
  }else if(strokes >= par+3){
      str = "Go Home!";
  }
 
  return str;

}
