const variants = {
  primary: "bg-amber-200 text-gray-900 hover:bg-amber-300 active:translate-y-px",
  outline: "border border-gray-300 text-gray-800 hover:bg-gray-100",
  ghost: "text-gray-900 hover:bg-gray-100",
};

const sizes = {
  md: "h-8 px-4 rounded-md text-sm",
  icon: "p-2 rounded-full",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`cursor-pointer inline-flex shrink-0 items-center justify-center font-medium transition
${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}