// Función que recibe una cadena de comandos y determina si el robot regresa al origen
function moverRobo(comandos) {

  let x = 0, y = 0; // Posición inicial en el plano
  const hechos = new Set(); // Guarda los movimientos ya realizados (para usar con '?')

  // Función auxiliar que actualiza la posición según la dirección
  function mover(dir) {
    if (dir === 'L') x--;
    else if (dir === 'R') x++;
    else if (dir === 'U') y++;
    else if (dir === 'D') y--;
  }

  // Función auxiliar que devuelve la dirección opuesta (para el modificador '!')
  function invertir(dir) {
    const opuestos = { L: 'R', R: 'L', U: 'D', D: 'U' };
    return opuestos[dir];
  }

  // Recorremos los comandos uno por uno
  for (let i = 0; i < comandos.length; i++) {
    let c = comandos[i];

    if (c === '*') {
      // Si hay un '*', duplicamos el siguiente movimiento
      let sig = comandos[++i]; // obtenemos el siguiente carácter
      if (!sig) break;
      mover(sig); mover(sig);
      hechos.add(sig);
    } 
    else if (c === '!') {
      // Si hay un '!', invertimos el siguiente movimiento
      let sig = comandos[++i];
      if (!sig) break;
      let inv = invertir(sig);
      mover(inv);
      hechos.add(inv); // cuenta como si hicimos el movimiento invertido
    } 
    else if (c === '?') {
      // Si hay un '?', solo se ejecuta si no se ha hecho antes
      let sig = comandos[++i];
      if (!sig) break;
      if (!hechos.has(sig)) {
        mover(sig);
        hechos.add(sig);
      }
    } 
    else {
      // Movimiento normal
      mover(c);
      hechos.add(c);
    }
  }

  // Si el robot vuelve al origen, devolvemos true; de lo contrario, su posición
  return (x === 0 && y === 0) ? true : [x, y];
}


console.log(moverRobo("R"));         
console.log(moverRobo("RL"));       
console.log(moverRobo("RLUD"));        
console.log(moverRobo("*RU"));       
console.log(moverRobo("R*U"));       
console.log(moverRobo("LLL!R")); 
console.log(moverRobo("R?R"));     
console.log(moverRobo("U?D"));           
console.log(moverRobo("R!L"));         
console.log(moverRobo("U!D"));       
console.log(moverRobo("R?L"));        
console.log(moverRobo("U?U"));       
console.log(moverRobo("*U?U"));       
console.log(moverRobo("U?D?U"));

console.log(moverRobo("R!U?U"));
console.log(moverRobo("UU!U?D"));


