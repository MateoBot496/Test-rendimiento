/* eslint-disable prettier/prettier */

import { useCallback, useEffect, useState } from "react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input as ShadInput } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const TOTAL_INPUTS = 1000

export default function SCNModal({SCNisOpen, setSCNisOpen,t1}: any){
    
    const [tiempo, setTiempo] = useState<string | null>(null);
        
    useEffect(() => {
    if (SCNisOpen) {
        requestAnimationFrame(() => {
        const t2 = performance.now();
        setTiempo((t2 - t1).toFixed(2));
        });
    } else {
        setTiempo(null); 
    }
    }, [SCNisOpen, t1]);

    const crearInputs = useCallback(() => {
        let array = []

        for(let i = 0; i < TOTAL_INPUTS; i++){
            array.push(<ShadInput key={i}  placeholder={i == 0 ? "0" : String(i)}  />)
            
        }

        return array
    }, [])

    return (
        <Dialog open={SCNisOpen} onOpenChange={setSCNisOpen}>
            <DialogContent className="sm:max-w-md n">
                <DialogHeader>
                    <DialogTitle> 
                        <p>{`Test SHADCN || Tiempo : ${tiempo} ms`}</p>
                    </DialogTitle>
                </DialogHeader>
                <div className="max-h-[50dvh] flex flex-col gap-1 overflow-y-auto">
                        
                    {crearInputs()}
                </div>
                <DialogFooter className="sm:justify-start">
                <DialogClose asChild>
                    <Button type="button">Close</Button>
                </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
  )
}