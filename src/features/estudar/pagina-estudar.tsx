"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpenText,
  Check,
  Copy,
  ExternalLink,
  ListChecks,
  Play,
  RotateCcw,
  Scale,
  TriangleAlert,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import { marcarTeoria } from "@/app/actions/ementa";
import { registrarQuestoesExternas } from "@/app/actions/sessoes";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/primitives";
import { useHidratado } from "@/components/timer/use-encerrar-sessao";
import {
  aulasNoCurso,
  buscasNoYoutube,
  CURSO_GRAN_URL,
  minutosTotais,
} from "@/content/videoaulas";
import type { DadosEstudar } from "@/lib/data/estudar";
import type { ArtigoRecortado, Dispositivo } from "@/lib/leis/recorte";
import { assuntoNoGran } from "@/lib/questoes/assuntos-gran";
import { assuntoParaBusca, disciplinaNosBancos } from "@/lib/questoes/filtro";
import { cn } from "@/lib/utils";
import { useSessaoTimer } from "@/stores/sessao-timer";

/** "**negrito**" vira <strong>; o resto é texto puro. */
function ComNegrito({ texto }: { texto: string }) {
  const partes = texto.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {partes.map((p, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-foreground">
            {p}
          </strong>
        ) : (
          p
        ),
      )}
    </>
  );
}

const RECUO: Record<Dispositivo["tipo"], string> = {
  caput: "",
  paragrafo: "mt-1.5",
  inciso: "pl-4",
  alinea: "pl-8",
  item: "pl-8",
  pena: "mt-1 font-medium",
  rubrica:
    "mt-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase",
  texto: "pl-4",
};

function CartaoArtigo({
  artigo,
  cor,
}: {
  artigo: ArtigoRecortado;
  cor: number;
}) {
  return (
    <>
      {artigo.cabecalhos.length > 0 && (
        <div className="col-span-full mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase first:mt-0">
          {artigo.cabecalhos.map((c, i) => (
            <span key={c} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>›</span>}
              {c}
            </span>
          ))}
        </div>
      )}
      <article className="rounded-lg border bg-card p-4 text-[15px] leading-relaxed">
        <header className="mb-1.5 flex flex-wrap items-baseline gap-2">
          <span
            className="rounded-md px-2 py-0.5 text-sm font-bold text-white"
            style={{ background: `var(--disc-${cor})` }}
          >
            {artigo.rotulo}
          </span>
          {artigo.rubrica && (
            <span className="text-sm font-medium text-muted-foreground">
              {artigo.rubrica}
            </span>
          )}
        </header>
        {artigo.dispositivos.map((d, i) => (
          <p key={i} className={RECUO[d.tipo]}>
            {d.texto}
          </p>
        ))}
      </article>
    </>
  );
}

const CORES_BLOCO = [1, 3, 4, 7, 2, 5, 6, 8];

export function PaginaEstudar({
  dados,
  revisao: revisaoPelaLink = false,
}: {
  dados: DadosEstudar;
  revisao?: boolean;
}) {
  const { topico, resumo, leiSeca } = dados;
  const hidratado = useHidratado();
  const timer = useSessaoTimer();
  const [teoria, setTeoria] = useState(topico.teoria);
  const [salvando, iniciarTransicao] = useTransition();
  const [feitas, setFeitas] = useState("");
  const [certas, setCertas] = useState("");
  const [externas, setExternas] = useState(dados.questoesExternas);
  const [registrando, iniciarRegistro] = useTransition();

  function registrar() {
    const f = Number(feitas);
    const c = Number(certas || 0);
    if (!Number.isInteger(f) || f < 1)
      return toast.error("Quantas questões você fez?");
    if (!Number.isInteger(c) || c < 0 || c > f)
      return toast.error("Os acertos têm de estar entre 0 e o total.");
    iniciarRegistro(async () => {
      const r = await registrarQuestoesExternas({
        topicoId: topico.id,
        disciplinaId: topico.disciplinaId,
        feitas: f,
        certas: c,
      });
      if (!r.ok) {
        toast.error(r.erro);
        return;
      }
      setExternas((e) => ({ feitas: e.feitas + f, certas: e.certas + c }));
      setFeitas("");
      setCertas("");
      toast.success(
        `${f} questões registradas, ${Math.round((100 * c) / f)}% de acerto.`,
      );
    });
  }

  const rodandoAqui =
    hidratado &&
    timer.status !== "parado" &&
    timer.contexto?.topicoId === topico.id;
  const rodandoOutro = hidratado && timer.status !== "parado" && !rodandoAqui;
  // revisão: veio de um item de revisão do Meu Dia, ou a sessão rodando é a revisão deste tópico
  const revisao =
    revisaoPelaLink || (rodandoAqui && timer.contexto?.tipo === "revisao");
  const assunto = assuntoParaBusca(topico.titulo, topico.disciplina);
  const noBanco = assuntoNoGran(topico.titulo, topico.pai);
  const noCurso = aulasNoCurso(topico.titulo, topico.pai);
  const buscas = buscasNoYoutube(assunto, topico.disciplina, topico.titulo);

  function alternarTeoria() {
    const nova = !teoria;
    setTeoria(nova);
    iniciarTransicao(async () => {
      const r = await marcarTeoria(topico.id, nova);
      if (!r.ok) {
        setTeoria(!nova);
        toast.error(r.erro ?? "Não deu para salvar.");
      } else if (nova)
        toast.success("Teoria concluída. As revisões foram agendadas.");
    });
  }

  function copiarAssunto() {
    void navigator.clipboard?.writeText(assunto).then(
      () =>
        toast.success("Palavra-chave copiada. Use na busca do Gran Questões."),
      () => toast.error("Não deu para copiar."),
    );
  }

  const pegadinhas =
    resumo && resumo.pegadinhas.length > 0 ? (
      <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
        <h3 className="mb-2 flex items-center gap-2 font-semibold text-destructive">
          <TriangleAlert className="size-4" />
          Onde a banca tenta te pegar
        </h3>
        <ul className="flex flex-col gap-1.5 text-[15px] leading-relaxed">
          {resumo.pegadinhas.map((p, i) => (
            <li key={i} className="flex gap-2">
              <span
                aria-hidden
                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-destructive/60"
              />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    ) : null;

  const secaoVideo = (
    <section
      id="video"
      aria-labelledby="titulo-video"
      className="scroll-mt-20 rounded-lg border bg-card p-4"
    >
      <h2
        id="titulo-video"
        className="flex items-center gap-2 font-semibold tracking-tight"
      >
        <Video className="size-4" />
        Videoaula{" "}
        <span className="text-sm font-normal text-muted-foreground">
          opcional, para dar a partida
        </span>
      </h2>
      {noCurso ? (
        <div className="mt-2 flex flex-col gap-2 text-sm">
          <p>
            No curso grátis do Gran, em{" "}
            <strong className="font-medium">
              {noCurso.disciplina} › {noCurso.topico}
            </strong>
            , com {noCurso.professor} ({minutosTotais(noCurso.aulas)} min no
            total
            {noCurso.parcial ? "; cobre só parte do tópico" : ""}):
          </p>
          <ul className="flex flex-col gap-0.5">
            {noCurso.aulas.map((a) => (
              <li key={a.n} className="flex gap-2">
                <span className="w-14 shrink-0 text-muted-foreground tabular-nums">
                  Aula {a.n}
                </span>
                <span className="min-w-0 flex-1">{a.titulo}</span>
                <span className="shrink-0 text-muted-foreground tabular-nums">
                  {a.duracao}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            Em 1,5x, uma aula leva uns 20 min. Veja uma por sessão e siga para o
            resumo; não precisa ver todas antes das questões.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm">
              <a href={CURSO_GRAN_URL} target="_blank" rel="noreferrer">
                Abrir o curso do Gran
                <ExternalLink />
              </a>
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-2 flex flex-col gap-2 text-sm">
          <p className="text-muted-foreground">
            O curso grátis do Gran não tem aula deste tópico. Busque no YouTube,
            de preferência com o mesmo professor da matéria:
          </p>
          <div className="flex flex-wrap gap-2">
            {buscas.map((b) => (
              <Button key={b.url} asChild variant="outline" size="sm">
                <a href={b.url} target="_blank" rel="noreferrer">
                  {b.rotulo}
                  <ExternalLink />
                </a>
              </Button>
            ))}
          </div>
        </div>
      )}
      {noCurso && (
        <p className="mt-2 text-xs text-muted-foreground">
          Sem o curso?{" "}
          <a
            href={buscas[0].url}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-foreground"
          >
            Buscar no YouTube
          </a>
          .
        </p>
      )}
    </section>
  );

  const secaoResumo = (
    <section
      id="resumo"
      aria-labelledby="titulo-resumo"
      className="scroll-mt-20"
    >
      <h2
        id="titulo-resumo"
        className="mb-3 text-lg font-semibold tracking-tight"
      >
        {revisao ? "Resumo" : "1. Resumo"}
      </h2>
      {resumo ? (
        <div className="flex flex-col gap-4">
          <p
            className="rounded-lg border-l-4 bg-muted/50 px-4 py-3 text-[15px] leading-relaxed"
            style={{ borderColor: `var(--disc-${topico.cor})` }}
          >
            {resumo.ideia}
          </p>
          <div className="grid gap-4 lg:grid-cols-2">
            {resumo.blocos.map((b, i) => {
              const cor = CORES_BLOCO[i % CORES_BLOCO.length];
              return (
                <div
                  key={b.titulo}
                  className="rounded-lg border border-t-4 bg-card p-4"
                  style={{ borderTopColor: `var(--disc-${cor})` }}
                >
                  <h3
                    className="mb-2 font-semibold"
                    style={{ color: `var(--disc-${cor})` }}
                  >
                    {b.titulo}
                  </h3>
                  <ul className="flex flex-col gap-1.5 text-[15px] leading-relaxed text-foreground/90">
                    {b.itens.map((it, j) => (
                      <li key={j} className="flex gap-2">
                        <span
                          aria-hidden
                          className="mt-2.5 size-1.5 shrink-0 rounded-full bg-muted-foreground/50"
                        />
                        <span>
                          <ComNegrito texto={it} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          {!revisao && pegadinhas}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
          O resumo deste tópico ainda não foi escrito.{" "}
          {leiSeca?.artigos.length
            ? "Comece direto pela lei seca abaixo e use as questões para achar o que importa."
            : "Use uma videoaula curta ou o material da ementa e vá para as questões."}
        </p>
      )}
    </section>
  );

  const secaoLeiSeca = (
    <section
      id="lei-seca"
      aria-labelledby="titulo-lei"
      className="scroll-mt-20"
    >
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="titulo-lei" className="text-lg font-semibold tracking-tight">
          {revisao ? "Lei seca" : "2. Lei seca"}
          {leiSeca?.lei ? `: ${leiSeca.lei.sigla ?? leiSeca.lei.titulo}` : ""}
        </h2>
        {leiSeca?.lei && (
          <Link
            href={`/leis/${leiSeca.lei.id}`}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            Abrir a lei inteira para grifar
            <ExternalLink className="size-3.5" />
          </Link>
        )}
      </div>
      {!leiSeca ? (
        <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
          Este tópico não cobra artigo de lei. Pule para as questões.
        </p>
      ) : leiSeca.aviso ? (
        <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
          {leiSeca.aviso}
        </p>
      ) : (
        <>
          <p className="mb-3 text-sm text-muted-foreground">
            {leiSeca.artigos.length}{" "}
            {leiSeca.artigos.length === 1 ? "artigo" : "artigos"}, sem os
            trechos revogados. Leia procurando o que o resumo marcou em negrito.
          </p>
          <div className="grid items-start gap-3 lg:grid-cols-2">
            {leiSeca.artigos.map((a) => (
              <CartaoArtigo
                key={`${a.numero.n}-${a.numero.s}`}
                artigo={a}
                cor={topico.cor}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );

  const secaoQuestoes = (
    <section
      id="questoes"
      aria-labelledby="titulo-questoes"
      className="scroll-mt-20"
    >
      <h2
        id="titulo-questoes"
        className="mb-3 text-lg font-semibold tracking-tight"
      >
        {revisao ? "1. Cinco questões, sem consultar nada" : "3. Questões"}
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border bg-card p-4">
          <h3 className="font-semibold">No Gran Questões</h3>
          <dl className="mt-2 grid grid-cols-[auto_1fr] items-start gap-x-3 gap-y-1.5 text-sm">
            <dt className="text-muted-foreground">Disciplina</dt>
            <dd className="font-medium">
              {noBanco?.disciplina ?? disciplinaNosBancos(topico.disciplina)}
            </dd>
            <dt className="text-muted-foreground">
              {noBanco
                ? noBanco.assuntos.length > 1
                  ? "Assuntos"
                  : "Assunto"
                : "Palavra-chave"}
            </dt>
            <dd className="min-w-0">
              {noBanco ? (
                <ul className="flex flex-col gap-1.5">
                  {noBanco.assuntos.map((a) => (
                    <li key={a.url}>
                      <a
                        href={a.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium underline-offset-2 hover:underline"
                      >
                        {a.nome}
                        <ExternalLink className="size-3 shrink-0 text-muted-foreground" />
                      </a>
                      {a.caminho && (
                        <span className="block text-xs text-muted-foreground">
                          em {a.caminho}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="flex items-center gap-1">
                  <span className="min-w-0 truncate font-medium">
                    {assunto}
                  </span>
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    onClick={copiarAssunto}
                    aria-label="Copiar palavra-chave"
                  >
                    <Copy />
                  </Button>
                </span>
              )}
            </dd>
            <dt className="text-muted-foreground">Banca</dt>
            <dd className="font-medium">Vunesp</dd>
            <dt className="text-muted-foreground">Escolaridade</dt>
            <dd className="font-medium">Superior</dd>
          </dl>
          <p className="mt-2 text-xs text-muted-foreground">
            {noBanco
              ? "Clique no assunto: o Gran abre com disciplina e assunto já marcados. Lá, acrescente banca Vunesp e escolaridade superior e clique em Filtrar questões. "
              : "Este tópico não tem assunto próprio no Gran: filtre disciplina, banca e escolaridade e use a palavra-chave na busca. "}
            Quer só o que caiu no TJ-SP? Marque também a instituição. Pule prova
            de juiz, delegado, procurador, defensor e cartório: cobram além do
            seu edital.{" "}
            {revisao
              ? "Faça 5."
              : "Faça 10 a 15; cada erro, volte ao artigo e grife."}
          </p>
          <Button asChild variant="outline" size="sm" className="mt-3">
            <a
              href={
                noBanco?.assuntos[0]?.url ??
                "https://questoes.grancursosonline.com.br/questoes-de-concursos"
              }
              target="_blank"
              rel="noreferrer"
            >
              Abrir o Gran Questões
              <ExternalLink />
            </a>
          </Button>
          <div className="mt-4 border-t pt-4">
            <p className="text-sm font-medium">Terminou? Registre aqui</p>
            <p className="text-xs text-muted-foreground">
              {externas.feitas > 0
                ? `Até agora: ${externas.feitas} questões deste tópico, ${Math.round((100 * externas.certas) / externas.feitas)}% de acerto.`
                : "Entra no gráfico de acertos do Meu Dia e no aproveitamento deste tópico."}
            </p>
            <form
              className="mt-2 flex flex-wrap items-end gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                registrar();
              }}
            >
              <div className="flex flex-col gap-1">
                <Label htmlFor="q-feitas" className="text-xs">
                  Fiz
                </Label>
                <Input
                  id="q-feitas"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={500}
                  value={feitas}
                  onChange={(e) => setFeitas(e.target.value)}
                  className="w-20"
                />
              </div>
              <div className="flex flex-col gap-1">
                <Label htmlFor="q-certas" className="text-xs">
                  Acertei
                </Label>
                <Input
                  id="q-certas"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={500}
                  value={certas}
                  onChange={(e) => setCertas(e.target.value)}
                  className="w-20"
                />
              </div>
              <Button
                type="submit"
                size="sm"
                variant="highlight"
                disabled={registrando || !feitas}
              >
                Registrar
              </Button>
            </form>
          </div>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <h3 className="font-semibold">No seu banco</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {dados.questoesNoBanco > 0
              ? `${dados.questoesNoBanco} ${dados.questoesNoBanco === 1 ? "questão" : "questões"} de provas da Vunesp ligadas a este tópico.`
              : "Nenhuma questão do seu banco está ligada a este tópico ainda."}
          </p>
          {dados.questoesNoBanco > 0 && (
            <Button asChild variant="outline" size="sm" className="mt-3">
              <Link
                href={`/questoes?disciplina=${topico.disciplinaId}&topico=${topico.id}&situacao=todas`}
              >
                Resolver aqui
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
      <header className="flex flex-col gap-4">
        <Link
          href="/"
          className="flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Meu Dia
        </Link>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex min-w-0 gap-3">
            <span
              aria-hidden
              className="w-1.5 shrink-0 rounded-full"
              style={{ background: `var(--disc-${topico.cor})` }}
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-muted-foreground">
                {topico.disciplina}
                {topico.pai ? ` · ${topico.pai}` : ""}
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">
                {topico.titulo}
              </h1>
              {revisao && (
                <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium">
                  <RotateCcw className="size-3" />
                  Revisão · 10 min
                </p>
              )}
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            {!rodandoAqui && revisao && (
              <Button
                asChild
                variant="outline"
                title="A revisão só conta como feita quando começa pelo item dela no Meu Dia."
              >
                <Link href="/">
                  <Play className="fill-current" />
                  Começar pelo Meu Dia
                </Link>
              </Button>
            )}
            {!rodandoAqui && !revisao && (
              <Button
                variant={rodandoOutro ? "outline" : "highlight"}
                disabled={rodandoOutro}
                title={
                  rodandoOutro
                    ? "Já há uma sessão rodando. Encerre no relógio do topo."
                    : undefined
                }
                onClick={() =>
                  timer.iniciar({
                    tipo: "teoria",
                    rotulo: `${topico.disciplina}: ${topico.titulo}`,
                    disciplinaId: topico.disciplinaId,
                    topicoId: topico.id,
                  })
                }
              >
                <Play className="fill-current" />
                Iniciar sessão
              </Button>
            )}
            {rodandoAqui && (
              <span className="flex h-9 items-center gap-2 rounded-md border px-3 text-sm text-muted-foreground">
                <span className="size-2 animate-pulse rounded-full bg-highlight" />
                Sessão rodando (relógio no topo)
              </span>
            )}
            {!revisao && (
              <Button
                variant={teoria ? "secondary" : "outline"}
                onClick={alternarTeoria}
                disabled={salvando}
              >
                <Check className={cn(!teoria && "opacity-40")} />
                {teoria ? "Teoria concluída" : "Marcar teoria concluída"}
              </Button>
            )}
          </div>
        </div>

        {revisao ? (
          <p className="rounded-lg border bg-card px-4 py-3 text-sm">
            <strong className="font-medium">
              Revisão é testar, não reler.
            </strong>{" "}
            <span className="text-muted-foreground">
              Primeiro 5 questões sem olhar nada (uns 7 min). Depois confira só
              o que errou (uns 3 min). Acertou tudo, acabou.
            </span>
          </p>
        ) : (
          <ol className="grid gap-2 text-sm sm:grid-cols-3">
            {[
              {
                n: 1,
                href: "#resumo",
                icone: BookOpenText,
                titulo: "Resumo",
                texto: "10 min. Entenda o mapa do tópico.",
              },
              {
                n: 2,
                href: "#lei-seca",
                icone: Scale,
                titulo: "Lei seca",
                texto: "15 min. Só os artigos do edital.",
              },
              {
                n: 3,
                href: "#questoes",
                icone: ListChecks,
                titulo: "Questões",
                texto: "20 min. Vunesp, deste assunto.",
              },
            ].map((p) => (
              <li key={p.n}>
                <a
                  href={p.href}
                  className="flex h-full items-start gap-3 rounded-lg border bg-card px-3 py-2.5 transition-colors hover:bg-muted/60"
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-muted text-xs font-bold">
                    {p.n}
                  </span>
                  <span>
                    <span className="flex items-center gap-1.5 font-medium">
                      <p.icone className="size-4" />
                      {p.titulo}
                    </span>
                    <span className="text-muted-foreground">{p.texto}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        )}
      </header>

      {revisao ? (
        <>
          {secaoQuestoes}
          <section
            aria-labelledby="titulo-conferir"
            className="flex flex-col gap-3"
          >
            <h2
              id="titulo-conferir"
              className="text-lg font-semibold tracking-tight"
            >
              2. Só depois, confira o que errou
            </h2>
            <p className="text-sm text-muted-foreground">
              Errou alguma? Leia o bloco do resumo ou o artigo que explica o
              erro, e passe o olho nas pegadinhas. Acertou tudo? Revisão feita.
            </p>
            {pegadinhas}
            <details className="group rounded-lg border bg-card">
              <summary className="cursor-pointer list-none px-4 py-3 font-medium select-none">
                <span className="group-open:hidden">
                  Abrir o resumo completo
                </span>
                <span className="hidden group-open:inline">
                  Fechar o resumo
                </span>
              </summary>
              <div className="border-t p-4">{secaoResumo}</div>
            </details>
            {leiSeca && (
              <details className="group rounded-lg border bg-card">
                <summary className="cursor-pointer list-none px-4 py-3 font-medium select-none">
                  <span className="group-open:hidden">
                    Abrir a lei seca do tópico
                  </span>
                  <span className="hidden group-open:inline">
                    Fechar a lei seca
                  </span>
                </summary>
                <div className="border-t p-4">{secaoLeiSeca}</div>
              </details>
            )}
          </section>
        </>
      ) : (
        <>
          {secaoVideo}
          {secaoResumo}
          {secaoLeiSeca}
          {secaoQuestoes}
        </>
      )}
    </div>
  );
}
