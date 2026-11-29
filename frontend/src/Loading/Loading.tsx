function Loading() {
  return (
    <div className="flex items-center justify-center gap-2 py-4 text-sm font-medium text-secondary">
      <span className="w-4 h-4 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
      <span>Cargando...</span>
    </div>
  );
}

export default Loading;