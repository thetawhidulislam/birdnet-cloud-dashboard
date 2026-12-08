export function StatusBanner({ loading, error }: { loading: boolean; error: string | null }) {
  if (error) {
    return (
      <div className="panel border-rust/40 p-4 mb-6 text-sm text-rust">
        {error}
      </div>
    );
  }
  if (loading) {
    return (
      <div className="panel p-4 mb-6 text-sm text-inkFaint">
        Loading live data…
      </div>
    );
  }
  return null;
}
