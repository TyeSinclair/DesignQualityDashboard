export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-12" role="status" aria-label="Loading">
      <div className="w-8 h-8 border-3 border-tui-blue/20 border-t-tui-blue rounded-full animate-spin" />
    </div>
  );
}
