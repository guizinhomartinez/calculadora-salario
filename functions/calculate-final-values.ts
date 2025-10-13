import type { DadosFormularioInterface } from "../components/main-section";

const tabelaINSS = (salarioMensal: number) => {
    let percentage = 0;
    let deduction = 0;

    if (salarioMensal <= 1518) {
        percentage = 7.5;
        deduction = 0;
    } else if (salarioMensal >= 1518.01 && salarioMensal <= 2793.88) {
        percentage = 9;
        deduction = 22.77;
    } else if (salarioMensal >= 2793.89 && salarioMensal <= 4190.83) {
        percentage = 12;
        deduction = 106.59;
    } else if (salarioMensal >= 4190.84 && salarioMensal <= 8157.41) {
        percentage = 14;
        deduction = 190.4;
    } else {
        percentage = 0;
        deduction = 951.62;
    }

    const returnedValues = {
        percentage: percentage,
        deduction: deduction,
    };

    return returnedValues;
};

const calculateFinalValues = (
    dadosFormulario: DadosFormularioInterface,
    possuiVT: boolean
): number[] => {
    const salarioHora: number =
        dadosFormulario.salarioMensal / dadosFormulario.jornadasMensal;
    const salarioDia =
        dadosFormulario.salarioMensal / dadosFormulario.diasUteis;
    const adicionalHE =
        salarioHora *
        (dadosFormulario.percentHe !== 0
            ? dadosFormulario.percentHe / 100
            : 1) *
        dadosFormulario.heFeitasHoras;
    const adicionalHN =
        salarioHora *
        (dadosFormulario.percentHn !== 0
            ? dadosFormulario.percentHn / 100
            : 1) *
        dadosFormulario.hnFeitasHoras;
    const reflexoFaltas = salarioDia * dadosFormulario.totalFaltas;
    const reflexoAtrasos = salarioHora * dadosFormulario.atrasosHoras;
    const reflexoDSR =
        dadosFormulario.salarioMensal /
        dadosFormulario.diasUteis /
        dadosFormulario.dsrMes;
    const calculoVT =
        dadosFormulario.valorPassagens *
        dadosFormulario.diasUteis *
        dadosFormulario.viagens;
    const valeTransporte = possuiVT
        ? dadosFormulario.salarioMensal * 0.006 > calculoVT
            ? dadosFormulario.salarioMensal * 0.006
            : calculoVT
        : 0;
    const salarioBruto =
        dadosFormulario.salarioMensal +
        adicionalHE +
        adicionalHN -
        reflexoAtrasos -
        reflexoAtrasos -
        valeTransporte;

    const INSS = tabelaINSS(dadosFormulario.salarioMensal);
    const reflexoINSS =
        (salarioBruto / INSS.percentage !== 0 ? INSS.percentage / 100 : 0) -
        INSS.deduction;
    const reflexoIR = 12;
    const salarioLiquido = salarioBruto - reflexoINSS - reflexoIR;

    return [
        salarioHora,
        adicionalHE,
        adicionalHN,
        reflexoFaltas,
        reflexoAtrasos,
        reflexoDSR,
        valeTransporte,
        salarioBruto,
        reflexoINSS,
        12,
        salarioLiquido,
    ];
};

export default calculateFinalValues;
