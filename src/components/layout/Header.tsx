import { AnimatedThemeToggler } from "../ui/animated-theme-toggler";

export default function Header() {
  return (
    <header className="flex items-center justify-between py-5 md:px-0 px-3 border-b">
      <p className="font-medium md:text-2xl text-xl">Task Manager</p>
      <AnimatedThemeToggler className="cursor-pointer" />
    </header>
  );
}
