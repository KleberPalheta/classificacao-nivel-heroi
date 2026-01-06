// Classificação de Nivel de Héroi
let nomeHeroi = "Super-Dio";
let nivelXp = 1005
let classificacao = "";


if (nivelXp <= 1000) {
    classificacao = "Ferro";
    console.log("O Herói " + nomeHeroi + " está no nível " + classificacao);


}

else if (nivelXp >= 1001 && nivelXp <= 2000) {
    classificacao = "Bronze";
    console.log("O Herói " + nomeHeroi + " está no nível " + classificacao);
}

else if (nivelXp >= 2001 && nivelXp <= 5000) {
    classificacao = "Prata";
    console.log("O Herói " + nomeHeroi + " está no nível " + classificacao);
}

else if (nivelXp >= 5001 && nivelXp <= 7000) {
    classificacao = "Ouro";
    console.log("O Herói " + nomeHeroi + " está no nível " + classificacao);
}
else if (nivelXp >= 7001 && nivelXp <= 8000) {
    classificacao = "Platina Diamante";
    console.log("O Herói " + nomeHeroi + " está no nível " + classificacao);
}
else if (nivelXp >= 8001 && nivelXp <= 9000) {
    classificacao = "Ascendente";
    console.log("O Herói " + nomeHeroi + " está no nível " + classificacao);
}
else if (nivelXp >= 9001 && nivelXp <= 10000) {
    classificacao = "Imortal";
    console.log("O Herói " + nomeHeroi + " está no nível " + classificacao);
}
else {
    nivelXp > 10001
    classificacao = "Radiante";
    console.log("O Herói " + nomeHeroi + " está no nível " + classificacao);
}