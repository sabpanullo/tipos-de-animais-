let v_Animais = ["camelo", "cavalo", "gata", "aguia", "onça", "pomba", "coruja", "mocho", "jacaré", "cobra"];

let vetor_a = ["sabiá", "bem-te-vi", ...v_Animais];
let vetor_b = ["jacaré", "cobra"]; 
let vetor_c = ["camelo", "cavalo", "gata", "onça"];
let vetor_d = [...vetor_b, ...vetor_c, "aguia", "pomba", "coruja", "mocho"];
let vetor_e = [...v_Animais, "cachorro", "tucano"];

console.log("vetor_a:", vetor_a);
console.log("vetor_b:", vetor_b);
console.log("vetor_c:", vetor_c);
console.log("vetor_d:", vetor_d);
console.log("vetor_e:", vetor_e);
