import CurrencyInput from "react-currency-input-field";
import FormsInput from "./forms-input";
import { Check } from "lucide-react";
import type { FormsData } from "../main-section";

export default function Forms({
    atrasosHoras,
    diasUteis,
    dsrMes,
    handleSubmit,
    heFeitasHoras,
    hnFeitasHoras,
    jornadasMensal,
    percentHe,
    percentHn,
    possuiVT,
    salarioMensal,
    semanasFaltosas,
    totalFaltas,
    setAtrasosHoras,
    setDiasUteis,
    setDsrMes,
    setHeFeitasHoras,
    setHnFeitasHoras,
    setJornadasMensal,
    setPercentHe,
    setPercentHn,
    setPossuiVT,
    setSalarioMensal,
    setSemanasFaltosas,
    setTotalFaltas,
    setValorPassagens,
    setViagens,
    valorPassagens,
    viagens,
}: FormsData) {
    return (
        <form
            className="flex flex-col gap-4 max-w-full"
            onSubmit={handleSubmit}
        >
            <FormsInput text="Salário mensal" placeholder="220" changeInput>
                <CurrencyInput
                    id="salário-mensal"
                    className="input-style"
                    prefix="R$"
                    placeholder="1518.00"
                    decimalsLimit={2}
                    value={salarioMensal}
                    onValueChange={(value) => setSalarioMensal(value ?? "0")} // value is already a dot-decimal string
                    required
                />
            </FormsInput>

            <FormsInput
                text="Jornadas mensal (em horas)"
                placeholder="220"
                value={jornadasMensal}
                onChange={(e: any) => setJornadasMensal(e.target.value)}
            />

            <div className="forms-rows">
                <FormsInput
                    text="Dias úteis"
                    placeholder="30"
                    value={diasUteis}
                    onChange={(e: any) => setDiasUteis(e.target.value)}
                />
                <FormsInput
                    text="DSR no mês"
                    placeholder="5"
                    value={dsrMes}
                    onChange={(e: any) => setDsrMes(e.target.value)}
                />
            </div>

            <div className="forms-rows">
                <FormsInput
                    text="HE feitas (em horas)"
                    placeholder="5"
                    value={heFeitasHoras}
                    onChange={(e: any) => setHeFeitasHoras(e.target.value)}
                />
                {(heFeitasHoras === "" || Number(heFeitasHoras) !== 0) && (
                    <FormsInput
                        text="Porcentagem da HE"
                        placeholder="40%"
                        value={percentHe}
                        onChange={(e: any) => setPercentHe(e.target.value)}
                    />
                )}
            </div>

            <div className="forms-rows">
                <FormsInput
                    text="HN feitas (em horas)"
                    placeholder="6"
                    value={hnFeitasHoras}
                    onChange={(e: any) => setHnFeitasHoras(e.target.value)}
                />
                {(hnFeitasHoras === "" || Number(hnFeitasHoras) !== 0) && (
                    <FormsInput
                        text="Porcentagem da HN"
                        placeholder="30%"
                        value={percentHn}
                        onChange={(e: any) => setPercentHn(e.target.value)}
                    />
                )}
            </div>

            <FormsInput
                text="Semanas faltosas"
                placeholder="0"
                value={semanasFaltosas}
                onChange={(e: any) => setSemanasFaltosas(e.target.value)}
            />
            <FormsInput
                text="Total de faltas"
                placeholder="0"
                value={totalFaltas}
                onChange={(e: any) => setTotalFaltas(e.target.value)}
            />
            <FormsInput
                text="Atrasos (em horas)"
                placeholder="0"
                value={atrasosHoras}
                onChange={(e: any) => setAtrasosHoras(e.target.value)}
            />

            <div className="flex gap-1.5 items-center pb-2">
                <label className="flex items-center cursor-pointer relative">
                    <input
                        type="checkbox"
                        checked={possuiVT}
                        onChange={(e) => setPossuiVT(e.target.checked)}
                        className="peer size-6 cursor-pointer transition-all duration-150 appearance-none rounded-md border border-slate-500 hover:bg-slate-200 active:bg-slate-300 checked:hover:!bg-blue-600 checked:active:!bg-blue-800 checked:bg-blue-500 checked:border-blue-500"
                        id="checkbox"
                    />
                    <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                        <Check size="16" strokeWidth="4" />
                    </span>
                </label>
                <label htmlFor="checkbox" className="text-black/75 select-none">
                    Possui Vale Transporte (VT)?
                </label>
            </div>

            {possuiVT && (
                <div className="px-3 py-2 rounded-lg bg-blue-100/50 border border-black/20 overflow-hidden">
                    <div className="forms-rows">
                        <FormsInput
                            text="Valor da passagem"
                            placeholder="0"
                            changeInput
                        >
                            <CurrencyInput
                                id="valor-da-passagem"
                                className="input-style"
                                prefix="R$"
                                placeholder="4.25"
                                decimalsLimit={2}
                                value={valorPassagens}
                                onValueChange={(value) =>
                                    setValorPassagens(value ?? "0")
                                } // value is already a dot-decimal string
                                required
                            />
                        </FormsInput>
                        <FormsInput
                            text="Número de viagens por dia"
                            placeholder="2"
                            value={viagens}
                            onChange={(e: any) => setViagens(e.target.value)}
                        />
                    </div>
                </div>
            )}

            <button
                className="px-3 py-2 w-full rounded-lg bg-blue-500 hover:bg-blue-600 active:bg-blue-700 active:scale-95 text-white cursor-pointer transition-all duration-100"
                type="submit"
            >
                Ver salário final
            </button>
        </form>
    );
}
