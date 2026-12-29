export default function Status({ loading, error }) {
  return <p role="status" className="py-10 text-center">{loading ? "Loading..." : error}</p>;
}
