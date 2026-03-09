/* eslint-disable prettier/prettier */
import { Dialog } from "primereact/dialog";
import { useCallback, useEffect, useState } from "react";
import { InputText } from 'primereact/inputtext';

export type PropType = {
  PRisOpen: boolean;
  setPRisOpen: (a: boolean) => void;
  t1: any;
};

        

const TOTAL_INPUTS = 1000

export default function PRModal({ PRisOpen, setPRisOpen,t1 }: PropType) {

  const [tiempo, setTiempo] = useState<string | null>(null);

  useEffect(() => {
    if (PRisOpen) {
      requestAnimationFrame(() => {
        const t2 = performance.now();

        setTiempo((t2 - t1).toFixed(2));
      });
    } else {
      setTiempo(null); 
    }
  }, [PRisOpen, t1]);
  
  const crearInputs = useCallback(() => {
        let array = []

        for(let i = 0; i < TOTAL_INPUTS; i++){
            array.push(<InputText key={i} placeholder={i == 0 ? "0" : String(i)} />)
            
        }

        return array
    }, [])

  return (
    <Dialog
      className="border-2 border-black rounded-xl p-4 max-w-1/2 bg-gray-100 shadow-xl w-1/2 h-[50dvh]"
      header={`Test PRIME REACT || Tiempo de render : ${tiempo} ms`}
      visible={PRisOpen}
      onHide={() => {
        if (!PRisOpen) return;
        setPRisOpen(false);
      }}
    >

      <div className="flex flex-col gap-1 overflow-y-auto">
        {crearInputs()}
      </div>
    </Dialog>
  );
}
