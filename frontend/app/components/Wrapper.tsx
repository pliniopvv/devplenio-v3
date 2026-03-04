import NavBar from "./NavBar";

export function Wrapper({ children }: { children: any }) {
  return (
    <div className="pt-5">
      <NavBar />
      <div className="font-monospace text-xs p-2">
        {children}
      </div>
    </div>
  );
}