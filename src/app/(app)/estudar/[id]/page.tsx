import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Skeleton } from "@/components/ui/primitives";
import { PaginaEstudar } from "@/features/estudar/pagina-estudar";
import { carregarEstudo } from "@/lib/data/estudar";
import { lerMinutos } from "@/lib/estudo/plano-bloco";

export const metadata: Metadata = { title: "Estudar" };

export default function EstudarPage({
  params,
  searchParams,
}: PageProps<"/estudar/[id]">) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
          <Skeleton className="h-10 w-96" />
          <Skeleton className="h-24" />
          <Skeleton className="h-[50vh]" />
        </div>
      }
    >
      <Conteudo params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function Conteudo({
  params,
  searchParams,
}: {
  params: PageProps<"/estudar/[id]">["params"];
  searchParams: PageProps<"/estudar/[id]">["searchParams"];
}) {
  await connection();
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const dados = await carregarEstudo(id);
  if (!dados) notFound();
  return <PaginaEstudar dados={dados} revisao={sp.revisao === "1"} minutos={lerMinutos(sp.min)} />;
}
