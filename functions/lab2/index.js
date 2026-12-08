let email = "apple.pie@example.com";
function maskEmail(email){
  let arri = email.indexOf("@");
  let rep = email.slice(1,arri);
  let op = rep.indexOf(-1)
  let po = rep.slice(0,op);
  let ast = "*";
  let repeat = ast.repeat(po.length);
  let start = email.replace(po, repeat);

  
  return start;
}
console.log(maskEmail(email));