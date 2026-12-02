import { useFetch } from "../hooks/useFetch";

export default function TransactionsTable() {
  const { data: transactions, loading, error } = useFetch("/api/transactions");

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error.message}</p>
  }

  return (
    <>
      <h2>Transacties</h2>
      <table>
        <thead>
          <tr>
            <th>id</th>
            <th>from_account</th>
            <th>to_account</th>
            <th>amount</th>
            <th>transaction_type</th>
            <th>transaction_date</th>
            <th>description</th>
          </tr>
        </thead>
        <tbody>
          {
            transactions.map(transaction =>
              <tr key={transaction.id}>
                <td>{transaction.id}</td>
                <td>{transaction.from_account}</td>
                <td>{transaction.to_account}</td>
                <td>{transaction.amount}</td>
                <td>{transaction.transaction_type}</td>
                <td>{transaction.transaction_date}</td>
                <td>{transaction.description}</td>
              </tr>
            )
          }
        </tbody>
      </table>
    </>
  );
}
