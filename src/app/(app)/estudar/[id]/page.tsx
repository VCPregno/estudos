import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Skeleton } from "@/components/ui/primitives";
import { PaginaEstudar } from "@/features/estudar/pagina-estudar";
import { carregarEstudo } from "@/lib/data/estudar";

export const metadata: Metadata = { title: "Estudar" };

export default function EstudarPage({ params }: PageProps<"/estudar/[id]">) {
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
      <Conteudo params={params} />
    </Suspense>
  );
}

async function Conteudo({ params }: { params: PageProps<"/estudar/[id]">["params"] }) {
  await connection();
  const { id } = await params;
  const dados = await carregarEstudo(id);
  if (!dados) notFound();
  return <PaginaEstudar dados={dados} />;
}
