export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`bg-[#2c3e2e] text-white px-4 py-2 rounded hover:bg-[#3b4e3c] transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
