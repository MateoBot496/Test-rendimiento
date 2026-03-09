//IMPORTS
//HERO
import { useDisclosure, Button as HeroButton } from "@heroui/react";

//SCN

//PRB
import { Button as PRButton } from "primereact/button";
import { useState } from "react";

import DefaultLayout from "@/layouts/default";
import { Button as SCNButton } from "@/components/ui/button";
import HeroModal from "@/components/HeroModal";
import SCNModal from "@/components/SCNModal";
import PRModal from "@/components/PRModal";

export default function IndexPage() {
  //HERO
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  //SCN
  const [SCNisOpen, setSCNisOpen] = useState(false);

  //PR
  const [PRisOpen, setPRisOpen] = useState(false);

  //Tiempo 1 t1
  const [t1, setT1] = useState(performance.now())

  // {generateInputs(HeroInput)}
  return (
    <DefaultLayout>
      <HeroButton color="primary" onClick={() => {setT1(performance.now()); onOpen()}}>
        HeroUi
      </HeroButton>
      <HeroModal isOpen={isOpen} onOpenChange={onOpenChange} t1={t1} />

      <SCNButton
        className="bg-green-100 text-black border-2 border-black"
        color="primary"
        onClick={() => {setT1(performance.now()); setSCNisOpen(true)}}
      >
        ShadCN
      </SCNButton>
      <SCNModal SCNisOpen={SCNisOpen} setSCNisOpen={setSCNisOpen} t1={t1} />

      <PRButton
        className="border-2 h-16 p-4 rounded-md bg-blue-100"
        color="primary"
        onClick={() => {setT1(performance.now()); setPRisOpen(true)}}
      >
        Prime React
      </PRButton>
      <PRModal PRisOpen={PRisOpen} setPRisOpen={setPRisOpen} t1={t1}></PRModal>
    </DefaultLayout>
  );
}
