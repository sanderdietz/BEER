import { useFetch } from "../hooks/useFetch";

export default function PluizenTable({ accountType }) {
  const { data: pluizen, loading, error } = useFetch(`/api/accounts?${accountType}`);

  if (loading) {
    return <p>Loading...</p>
  }
  if (error) {
    return <p>{error.message}</p>
  }

  return (
    <table className="table">
      <thead>
        <tr>
          <th scope="col">naam</th>
          <th scope="col">saldo</th>
        </tr>
      </thead>
      <tbody>
        {
          pluizen.map(pluis =>
            <tr key={pluis.id}>
              <td>{pluis.name}</td>
              <td>{pluis.balance}</td>
            </tr>
          )
        }
      </tbody>
    </table>
  );
}
