let count = 0;
let res = 0
function cardCounter(card){
    switch(card){
      case 2:
      case 3:
      case 4:
      case 5:
      case 6:
        count += 1;
        break;
      case 7:
      case 8:
      case 9:
        count;
        break;
      case 10:
      case "J":
      case "Q":
      case "K":
      case "A":
        count -= 1;
        break;

    }

    if(count >0){
      return count+" Bet";
    }

    if(count <= 0){
      return count+ " Hold";
    }
}

cardCounter(2);
cardCounter(3);
cardCounter(4);
cardCounter(5);
console.log(cardCounter(6));

