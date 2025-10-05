export function Button({ children, className = '', ...props }) {
  return (
    <button
      {...props}
      className={`px-5 py-2 rounded-full transition-all duration-300 font-semibold 
      ${className}`}
    >
      {children}
    </button>
  );
}
