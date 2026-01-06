// Classificação de Nível de Herói
let nomeHeroi = "Super-Dio";
let nivelXp = 1700;
let classificacao = "";

switch (true) {
    case (nivelXp <= 1000):
        classificacao = "Ferro";
        break;

    case (nivelXp >= 1001 && nivelXp <= 2000):
        classificacao = "Bronze";
        break;

    case (nivelXp >= 2001 && nivelXp <= 5000):
        classificacao = "Prata";
        break;

    case (nivelXp >= 5001 && nivelXp <= 7000):
        classificacao = "Ouro";
        break;

    case (nivelXp >= 7001 && nivelXp <= 8000):
        classificacao = "Platina Diamante";
        break;

    case (nivelXp >= 8001 && nivelXp <= 9000):
        classificacao = "Ascendente";
        break;

    case (nivelXp >= 9001 && nivelXp <= 10000):
        classificacao = "Imortal";
        break;

    default:
        classificacao = "Radiante";
}

console.log("O Herói " + nomeHeroi + " está no nível " + classificacao);