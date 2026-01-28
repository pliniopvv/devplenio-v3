import type { Route } from "./+types/home";
import { JournalFont } from "~/components/JournalFont";
import NavBar from "~/components/NavBar";
import { Fragment } from "react/jsx-runtime";
import { Wrapper } from "~/components/Wrapper";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "DevPlenio" },
    { name: "description", content: "Bem vindo à página do Dev. Plenio!" },
  ];
}

export default function Home() {
  return (
    <Wrapper>
      <p>Home</p>
    </Wrapper>
  );
}
