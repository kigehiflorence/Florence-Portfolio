export function Card({ children, className = '' }) {
  return (
    <div className={`rounded-2xl border border-gray-700 bg-[#0b0b0b] shadow-lg ${className}`}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = '' }) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}
