import { useState } from "react";
import { useFetch } from "../hooks/useFetch";

export default function DeclarationForm({ onClose }) {
  const [showAanwezigen, setShowAanwezigen] = useState(false);
  const { data: pluizen, loading, error } = useFetch("/api/accounts?meeloper&lid&oud_lid&order=initiation_date");

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error.message}</p>
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const { accountID, amount, date, description, transactionType } = Object.fromEntries(formData.entries());

    let body = {
      amount: Number(amount),
      fromAccount: Number(accountID),
      transactionDate: date,
      description: description
    }

    const resTransactionType = await fetch(`/api/transactions/types/${transactionType}`);
    body["transactionType"] = await resTransactionType.json();

    const resToAccount = await fetch("/api/accounts/overigID");
    body["toAccount"] = await resToAccount.json();

    console.log(body);

    const res = await fetch("/api/transactions", {
      method: "POST",
      body: JSON.stringify(body),
      headers: { "Content-Type": "application/json" }
    });

    if (res.ok) {
      onClose();
    }
  }

  return (
    <div className="modal fade show d-block">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="modal-title fs-5">Declaratieformulier</h1>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row">
                <div className="col-6">
                  <label>Bedrag</label>
                  <input
                    name="amount"
                    required
                    className="form-control"
                    type="number"
                    min="0"
                    step="0.01"
                  />
                </div>
                <div className="col-6">
                  <label>Datum</label>
                  <input
                    name="date"
                    required
                    className="form-control"
                    type="date"
                  />
                </div>
              </div>
              <div className="row">
                <div className="col">
                  <label>Omschrijving</label>
                  <input
                    name="description"
                    required
                    className="form-control"
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-6">
                  <label>Naam</label>
                  <select
                    name="accountID"
                    required
                    className="form-select"
                    defaultValue={""}
                  >
                    <option value={""} disabled>Selecteer je naam</option>
                    {
                      pluizen.map(pluis =>
                        <option key={pluis.id} value={pluis.id}>{pluis.name}</option>
                      )
                    }
                  </select>
                </div>
                <div className="col-6">
                  <label>Type</label>
                  <select
                    name="transactionType"
                    required
                    className="form-select"
                    defaultValue={""}
                    onChange={e => setShowAanwezigen(e.target.value === "eten" || e.target.value === "overig")}
                  >
                    <option value={""} disabled>Selecteer een type</option>
                    <option value={"cadeau"}>Cadeau</option>
                    <option value={"eten"}>Eten</option>
                    <option value={"overig"}>Overig</option>
                  </select>
                </div>
              </div>
              {
                showAanwezigen && (
                  <>
                  <label>Aanwezigen</label>
                    <div className="row row-cols-4">
                      {
                        pluizen.map(pluis => (
                          <div key={pluis.id} className="col">
                            <input
                              name={pluis.id}
                              type="checkbox"
                              className="btn-check"
                              id={pluis.id}
                            />
                            <label
                              className="btn btn-outline-dark"
                              htmlFor={pluis.id}
                            >
                              {pluis.name}
                            </label>
                          </div>
                        ))
                      }
                    </div>
                  </>
                )
              }
            </div>
            <div className="modal-footer">
              <input
                type="submit"
                className="btn btn-primary"
                value="Verzenden"
              />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Annuleer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
