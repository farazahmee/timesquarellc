import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="TimeSquare LLC home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <img
        src="/logo-timesquare.png"
        alt=""
        width={1817}
        height={342}
        className="h-[27px] w-auto opacity-90 transition-opacity duration-300 group-hover:opacity-100"
      />
    </Link>
  );
}
