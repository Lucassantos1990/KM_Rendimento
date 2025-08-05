
    function calcularKM() {
        let metaDiaria = parseFloat(document.getElementById('metaDiaria').value);
        let kmDia = parseFloat(document.getElementById('kmDia').value);
        let custosFixos = parseFloat(document.getElementById('custosFixos').value);
        let manutencao = parseFloat(document.getElementById('manutencao').value);
        let diasSemana = parseFloat(document.getElementById('diasSemana').value);

        if (isNaN(metaDiaria) || isNaN(kmDia) || isNaN(custosFixos) || isNaN(manutencao) || isNaN(diasSemana)) {
            document.getElementById('resultado').innerText = "Preencha todos os campos corretamente.";
            return;
        }

        let semanasMes = 4;
        let totalDiasMes = diasSemana * semanasMes;
        let totalKMmes = kmDia * totalDiasMes;
        let receitaDesejada = metaDiaria * totalDiasMes;
        let totalCustos = custosFixos + manutencao;

        let custoPorKM = totalCustos / totalKMmes;
        let valorPorKM = receitaDesejada / totalKMmes;

        document.getElementById('resultado').innerHTML = `Valor Mínimo por KM: <strong>R$ ${valorPorKM.toFixed(2)}</strong><br> (Custo por KM: R$ ${custoPorKM.toFixed(2)})`;
    }