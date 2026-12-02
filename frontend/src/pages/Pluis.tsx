import { useState } from "react";
import DeclarationForm from "../components/DeclarationForm";
import Logout from "../components/Logout";
import PluizenTable from "../components/PluizenTable";

export default function Pluis() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <h1>Pluizen</h1>
      <PluizenTable accountType="lid"/>
      <h1>Meelopers</h1>
      <PluizenTable accountType="meeloper"/>
      <h1>Oud-pluizen</h1>
      <PluizenTable accountType="oud_lid"/>
      <button
        className="btn btn-primary"
        type="button"
        onClick={() => setShowModal(true)}
      >
        Declaratieformulier
      </button>
      <Logout />
      {
        showModal && <DeclarationForm onClose={() => setShowModal(false) }/>
      }
    </>
  );
}
