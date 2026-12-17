import Link from "next/link";
import "./Button.css";

const variants = { gold: "btn gold", out: "btn out", olive: "btn ol" };

export default function Button({ href, variant = "gold", className = "", children, ...props }) {
  const cls = `${variants[variant]} ${className}`.trim();
  if (href) {
    return (
      <Link href={href} className={cls} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  );
}