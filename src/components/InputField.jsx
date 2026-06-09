export default function InputField({ label, placeholder, type = "text", ...props }) {
  return (
    <div className="relative w-full mb-5">
      {/* Floating Label intersecting the border */}
      <label className="absolute left-3 -top-2.5 bg-[#F7F8FA] px-1 text-sm font-semibold text-[#7A44FF]">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7A44FF] bg-transparent text-gray-800"
        {...props}
      />
    </div>
  );
}