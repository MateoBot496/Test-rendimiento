/* eslint-disable prettier/prettier */
import { Input } from "@heroui/input";
import { Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/modal";
import { useCallback, useEffect, useState } from "react";
//{generateInputs(HeroInput)}

const TOTAL_INPUTS = 1000




export default function HeroModal({isOpen, onOpenChange, t1}: any){
    const [tiempo, setTiempo] = useState<string | null>(null);
    
      useEffect(() => {
        if (isOpen) {
          requestAnimationFrame(() => {
            const t2 = performance.now();

            setTiempo((t2 - t1).toFixed(2));
          });
        } else {
          setTiempo(null); 
        }
      }, [isOpen, t1]);

    const crearInputs = useCallback(() => {
        let array = []

        for(let i = 0; i < TOTAL_INPUTS; i++){
            array.push(<Input key={i} placeholder={i == 0 ? "0" : String(i)} />)
            
        }

        return array
    }, [])
    
    return(
        <Modal
            isOpen={isOpen}
            scrollBehavior="inside"
            size="3xl"
            onOpenChange={onOpenChange}
            >
            <ModalContent>
                <ModalHeader>
                    <p>{`Test HEROUI || Tiempo : ${tiempo} ms`}</p>
                </ModalHeader>
                <ModalBody>
                    {crearInputs()}
                </ModalBody>
            </ModalContent>
      </Modal>
    )
}