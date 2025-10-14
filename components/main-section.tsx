import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import Forms from "./forms/forms";
import calculateFinalValues from "../functions/calculate-final-values";
import { ArrowLeft } from "lucide-react";

const allStrings = [
    "Salário hora",
    "Adicional pela HE",
    "Adicional pela HN",
    "Reflexo de faltas",
    "Reflexo de atrasos",
    "Reflexo DSR",
    "Vale transporte",
    "Salário bruto",
    "Desconto do INSS",
    "Desconto do IR",
    "Salário líquido",
];

export interface FormsData {
    salarioMensal: string;
    setSalarioMensal: Dispatch<SetStateAction<string>>;
    jornadasMensal: string;
    setJornadasMensal: Dispatch<SetStateAction<string>>;
    diasUteis: string;
    setDiasUteis: Dispatch<SetStateAction<string>>;
    dsrMes: string;
    setDsrMes: Dispatch<SetStateAction<string>>;
    heFeitasHoras: string;
    setHeFeitasHoras: Dispatch<SetStateAction<string>>;
    percentHe: string;
    setPercentHe: Dispatch<SetStateAction<string>>;
    hnFeitasHoras: string;
    setHnFeitasHoras: Dispatch<SetStateAction<string>>;
    percentHn: string;
    setPercentHn: Dispatch<SetStateAction<string>>;
    semanasFaltosas: string;
    setSemanasFaltosas: Dispatch<SetStateAction<string>>;
    totalFaltas: string;
    setTotalFaltas: Dispatch<SetStateAction<string>>;
    atrasosHoras: string;
    setAtrasosHoras: Dispatch<SetStateAction<string>>;
    possuiVT: boolean;
    setPossuiVT: Dispatch<SetStateAction<boolean>>;
    valorPassagens: string;
    setValorPassagens: Dispatch<SetStateAction<string>>;
    viagens: string;
    setViagens: Dispatch<SetStateAction<string>>;
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export interface DadosFormularioInterface {
    salarioMensal: number;
    jornadasMensal: number;
    diasUteis: number;
    dsrMes: number;
    heFeitasHoras: number;
    percentHe: number;
    hnFeitasHoras: number;
    percentHn: number;
    semanasFaltosas: number;
    totalFaltas: number;
    atrasosHoras: number;
    possuiVT: boolean;
    viagens: number;
    valorPassagens: number;
}

export default function MainSection() {
    const [seeResults, setSeeResults] = useState(false);
    const [seeData, setSeeData] = useState(false);
    const [data, setData] = useState<any>([]);

    const [salarioMensal, setSalarioMensal] = useState<string>("0");
    const [jornadasMensal, setJornadasMensal] = useState<string>("");
    const [diasUteis, setDiasUteis] = useState<string>("");
    const [dsrMes, setDsrMes] = useState<string>("");
    const [heFeitasHoras, setHeFeitasHoras] = useState<string>("");
    const [percentHe, setPercentHe] = useState<string>("");
    const [hnFeitasHoras, setHnFeitasHoras] = useState<string>("");
    const [percentHn, setPercentHn] = useState<string>("");
    const [semanasFaltosas, setSemanasFaltosas] = useState<string>("");
    const [totalFaltas, setTotalFaltas] = useState<string>("");
    const [atrasosHoras, setAtrasosHoras] = useState<string>("");
    const [possuiVT, setPossuiVT] = useState<boolean>(false);
    const [valorPassagens, setValorPassagens] = useState<string>("");
    const [viagens, setViagens] = useState<string>("");

    const [finalValues, setFinalValues] = useState<number[]>([
        0, // Salário hora,
        0, // Adicional pela HE,
        0, // Adicional pela HN,
        0, // Reflexo de faltas,
        0, // Reflexo de atrasos,
        0, // Reflexo DSR,
        0, // Vale transporte,
        0, // Salário bruto,
        0, // Desconto do INSS,
        0, // Desconto do IR,
        0, // Salário líquido,
    ]);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSeeResults(true);

        const sanitized = salarioMensal
            .replace(/[^\d.-]/g, "")
            .replace(",", ".");
        const salarioNumber = Number(sanitized);

        const sanitizedPassagm = valorPassagens
            .replace(/[^\d.-]/g, "")
            .replace(",", ".");
        const valorPassagensFinal = Number(sanitizedPassagm);

        const dadosFormulario: DadosFormularioInterface = {
            salarioMensal: Number(salarioNumber),
            jornadasMensal: Number(jornadasMensal),
            diasUteis: Number(diasUteis),
            dsrMes: Number(dsrMes),
            heFeitasHoras: Number(heFeitasHoras),
            percentHe: Number(percentHe),
            hnFeitasHoras: Number(hnFeitasHoras),
            percentHn: Number(percentHn),
            semanasFaltosas: Number(semanasFaltosas),
            totalFaltas: Number(totalFaltas),
            atrasosHoras: Number(atrasosHoras),
            possuiVT,
            viagens: Number(viagens),
            valorPassagens: valorPassagensFinal,
        };

        setData(dadosFormulario);

        // console.log(dadosFormulario);

        const result = calculateFinalValues(dadosFormulario, possuiVT);
        setFinalValues(result);
        // console.log(result);
    }

    const formatter = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    });

    useEffect(() => {
        if (Number(heFeitasHoras) === 0) setPercentHe("");
    }, [heFeitasHoras, percentHe]);

    useEffect(() => {
        if (Number(hnFeitasHoras) === 0) setPercentHn("");
    }, [hnFeitasHoras, percentHn]);

    const labels: Record<string, string> = {
        salarioMensal: "Salário Mensal",
        jornadasMensal: "Jornada Mensal",
        diasUteis: "Dias Úteis",
        dsrMes: "DSR do Mês",
        heFeitasHoras: "Horas Extras Feitas",
        percentHe: "Percentual da HE",
        hnFeitasHoras: "Horas Noturnas Feitas",
        percentHn: "Percentual da HN",
        semanasFaltosas: "Semanas Faltosas",
        totalFaltas: "Total de Faltas",
        atrasosHoras: "Horas de Atraso",
        possuiVT: "Possui Vale Transporte (VT)",
        valorPassagens: "Valor das Passagens",
        viagens: "Viagens",
    };

    return (
        <div className="flex flex-col gap-2 justify-center items-center p-3 mb-12">
            <div className="bg-blue-100/25 p-5 rounded-lg border-2 border-black/10 max-w-xl w-full flex flex-col gap-4">
                {!seeResults ? (
                    <Forms
                        atrasosHoras={atrasosHoras}
                        diasUteis={diasUteis}
                        dsrMes={dsrMes}
                        handleSubmit={handleSubmit}
                        heFeitasHoras={heFeitasHoras}
                        hnFeitasHoras={hnFeitasHoras}
                        jornadasMensal={jornadasMensal}
                        percentHe={percentHe}
                        percentHn={percentHn}
                        possuiVT={possuiVT}
                        salarioMensal={salarioMensal}
                        semanasFaltosas={semanasFaltosas}
                        setAtrasosHoras={setAtrasosHoras}
                        setDiasUteis={setDiasUteis}
                        setDsrMes={setDsrMes}
                        setHeFeitasHoras={setHeFeitasHoras}
                        setHnFeitasHoras={setHnFeitasHoras}
                        setJornadasMensal={setJornadasMensal}
                        setPercentHe={setPercentHe}
                        setPercentHn={setPercentHn}
                        setPossuiVT={setPossuiVT}
                        setSalarioMensal={setSalarioMensal}
                        setSemanasFaltosas={setSemanasFaltosas}
                        setTotalFaltas={setTotalFaltas}
                        totalFaltas={totalFaltas}
                        setValorPassagens={setValorPassagens}
                        setViagens={setViagens}
                        valorPassagens={valorPassagens}
                        viagens={viagens}
                    />
                ) : (
                    <div className="flex flex-col gap-4">
                        <h1 className="text-2xl font-bold text-center">
                            Resultados:
                        </h1>
                        <button
                            className="max-w-48 px-3 py-2 w-full mx-auto rounded-lg border border-blue-400 hover:bg-blue-400 active:bg-blue-500 active:scale-95 text-black cursor-pointer transition-all duration-100"
                            onClick={() => setSeeData((prev) => !prev)}
                        >
                            Ver dados enviados
                        </button>
                        {seeData && (
                            <div className="bg-blue-100/75 border border-black/20 rounded-lg overflow-hidden p-4 flex flex-col justify-center">
                                {Object.entries(data).map(([key, value]) => (
                                    <p key={key} className="text-justify">
                                        <strong>{labels[key] ?? key}:</strong>{" "}
                                        {String(value)
                                            .replace("false", "não")
                                            .replace("true", "sim")}
                                    </p>
                                ))}
                            </div>
                        )}
                        <div className="bg-blue-100/75 border border-black/20 rounded-lg overflow-hidden">
                            <div className="flex justify-between items-start">
                                <div className="[&>:nth-child(2n+1)]:bg-blue-200 [&>:nth-child(1n+1)]:bg-blue-200/40 border-r border-r-black/20 flex-1">
                                    {allStrings.map((element, index) => (
                                        <p
                                            key={index}
                                            className="px-3 py-1 flex-1"
                                        >
                                            {element}
                                        </p>
                                    ))}
                                </div>
                                <div className="[&>:nth-child(2n+1)]:bg-blue-200 [&>:nth-child(1n+1)]:bg-blue-200/25 flex-1">
                                    {finalValues.map((element, index) => (
                                        <p
                                            key={index}
                                            className="text-right px-3 py-1 flex-1"
                                        >
                                            {formatter.format(Number(element))}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <button
                            className="px-3 py-2 w-full rounded-lg bg-blue-500 hover:bg-blue-600 active:bg-blue-700 active:scale-95 text-white cursor-pointer transition-all duration-100 flex justify-between items-center"
                            onClick={() => location.reload()}
                        >
                            <ArrowLeft size="20" />
                            Recomeçar
                            <ArrowLeft className="opacity-0" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
