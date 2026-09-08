import { ThemeToggle } from "@/components/ThemeToggle";

export function Masthead() {
  return (
    <div className="masthead">
      <p className="masthead__name">
        <span className="name-swap">
          <span className="name-swap__track">
            <span>Yunpeng</span>
            <span>Jeff</span>
          </span>
        </span>
        <span>Cui</span>
      </p>

      <ThemeToggle />
    </div>
  );
}
