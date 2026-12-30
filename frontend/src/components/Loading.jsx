export default function Loading() {
  return (
    <div className="card loading-box">
      <div className="spinner" aria-hidden="true" />
      <p>Analyzing prompt with ML classifier...</p>
    </div>
  );
}