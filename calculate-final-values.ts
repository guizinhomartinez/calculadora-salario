import type { DadosFormularioInterface } from "../components/main-section";

const calculateFinalValues = (
    dadosFormulario: DadosFormularioInterface,
    possuiVT: boolean
): number[] => {
    const salarioHora: number =
        dadosFormulario.salarioMensal / dadosFormulario.jornadasMensal;
    const salarioDia =
        dadosFormulario.salarioMensal / 30;
    const adicionalHE =
        salarioHora *
        (dadosFormulario.percentHe !== 0
            ? dadosFormulario.percentHe / 100 + 1
            : 1) *
        dadosFormulario.heFeitasHoras;
    const adicionalHN =
        salarioHora *
        (dadosFormulario.percentHn !== 0
            ? dadosFormulario.percentHn / 100 + 1
            : 1) *
        dadosFormulario.hnFeitasHoras;
    const reflexoFaltas = salarioDia * dadosFormulario.totalFaltas;
    const reflexoAtrasos = salarioHora * dadosFormulario.atrasosHoras;
    const reflexoDSR =
        (dadosFormulario.salarioMensal + adicionalHN + adicionalHE) /
        dadosFormulario.diasUteis *
        (dadosFormulario.dsrMes - dadosFormulario.semanasFaltosas);
    const calculoVT =
        dadosFormulario.valorPassagens *
        dadosFormulario.diasUteis *
        dadosFormulario.viagens;
    const valeTransporte = possuiVT
        ? dadosFormulario.salarioMensal * 0.06 < calculoVT
            ? dadosFormulario.salarioMensal * 0.06
            : calculoVT
        : 0;
    const salarioBruto =
        dadosFormulario.salarioMensal +
        adicionalHE +
        adicionalHN +
        reflexoDSR -
        reflexoAtrasos -
        reflexoFaltas -
        valeTransporte;

    const tabelaINSS = (salarioBruto: number) => {
    let percentage;
    let deduction;

    if (salarioBruto <= 1518) {
        percentage = 7.5;
        deduction = 0;
    } else if (salarioBruto >= 1518.01 && salarioBruto <= 2793.88) {
        percentage = 9;
        deduction = 22.77;
    } else if (salarioBruto >= 2793.89 && salarioBruto <= 4190.83) {
        percentage = 12;
        deduction = 106.59;
    } else if (salarioBruto >= 4190.84 && salarioBruto <= 8157.41) {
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

    const INSS = tabelaINSS(dadosFormulario.salarioMensal);
    const reflexoINSS = Math.max(
    salarioBruto * (INSS.percentage / 100) - INSS.deduction,
    0
);
    
    const base_irrf = salarioBruto - reflexoINSS  
            let aliquota_irrf;
            let dedução_irrf;
            if (base_irrf <= 2428.8) {
                aliquota_irrf = 0;
                dedução_irrf = 0;
            } else if (base_irrf > 2428.8 && base_irrf <= 2826.65) {
                aliquota_irrf = 0.075;
                dedução_irrf = 182.16;
            } else if (base_irrf > 2826.65 && base_irrf <= 3751.05) {
                aliquota_irrf = 0.15;
                dedução_irrf = 394.16
            } else if (base_irrf > 3751.05 && base_irrf <= 4664.68) {
                aliquota_irrf = 0.225;
                dedução_irrf = 675.49;
            } else {
                aliquota_irrf = 0.275;
                dedução_irrf = 908.73;
            }
            const reflexoIR = base_irrf*aliquota_irrf-dedução_irrf;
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
        reflexoIR,
        salarioLiquido,
    ];
};


export default calculateFinalValues;