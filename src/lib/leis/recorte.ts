/**
 * Lei seca por tópico: lê a referência de artigos que vem no título do tópico
 * da ementa ("(CPC, arts. 42 a 53 e 64 a 66)", "Lei n.º 6.830/1980 (artigos
 * 1º; 2º; 7º)", "Tomo I – Capítulo III: (art. 33)") e recorta do texto da lei
 * só esses artigos, já separados em blocos (cabeçalhos, rubrica, caput,
 * parágrafos, incisos e alíneas).
 *
 * Funções puras: o texto vem de `leis.texto` (uma linha por parágrafo, como
 * sai de `htmlParaTexto` / `pdfParaTexto`).
 */

export interface NumeroArtigo {
  /** parte numérica: "1.169" vira 1169 */
  n: number;
  /** sufixo de artigo incluído depois: "396-A" vira "A"; vazio quando não há */
  s: string;
}

export interface IntervaloArtigos {
  de: NumeroArtigo;
  ate: NumeroArtigo;
}

export type ChaveLei = { tipo: "sigla"; valor: string } | { tipo: "numero"; valor: string } | { tipo: "nscgj" };

export interface ReferenciaLei {
  lei: ChaveLei;
  /** null = a lei inteira */
  intervalos: IntervaloArtigos[] | null;
}

export type TipoDispositivo = "caput" | "paragrafo" | "inciso" | "alinea" | "item" | "pena" | "rubrica" | "texto";

export interface Dispositivo {
  tipo: TipoDispositivo;
  texto: string;
}

export interface ArtigoRecortado {
  /** "Art. 42", "Art. 1º", "Art. 396-A" */
  rotulo: string;
  numero: NumeroArtigo;
  /** títulos de estrutura que abrem este artigo (TÍTULO, CAPÍTULO, Seção...) */
  cabecalhos: string[];
  /** nome do artigo, quando a lei traz (ex.: "Homicídio simples" no CP) */
  rubrica: string | null;
  dispositivos: Dispositivo[];
}

// -----------------------------------------------------------------------------
// Números de artigo
// -----------------------------------------------------------------------------

const NUM = String.raw`(\d{1,3}(?:\.\d{3})*)(?:\s*-\s*([A-Z])\b)?`;

function numero(n: string, s?: string): NumeroArtigo {
  return { n: Number(n.replace(/\./g, "")), s: s ?? "" };
}

export function compararNumero(a: NumeroArtigo, b: NumeroArtigo) {
  return a.n !== b.n ? a.n - b.n : a.s < b.s ? -1 : a.s > b.s ? 1 : 0;
}

export function rotuloArtigo(x: NumeroArtigo) {
  const n = x.n >= 1000 ? `${Math.floor(x.n / 1000)}.${String(x.n % 1000).padStart(3, "0")}` : String(x.n);
  return `Art. ${n}${x.n < 10 && !x.s ? "º" : ""}${x.s ? `-${x.s}` : ""}`;
}

/** "1º; 2º, 8º a 10 e 1.091-A" → intervalos. Ignora "§ 1º", "inciso XX", "parágrafo único". */
export function lerListaArtigos(lista: string): IntervaloArtigos[] {
  const out: IntervaloArtigos[] = [];
  for (const parte of lista.split(/\s*[;,]\s*|\s+e\s+/)) {
    const p = parte.trim();
    if (!p || /^(§|par[aá]grafo|inciso|al[ií]nea|caput)/i.test(p)) continue;
    const m = p.match(new RegExp(String.raw`^(?:arts?\.?\s*)?${NUM}\s*[º°o]?(?:\s*(?:a|até|-)\s*${NUM}\s*[º°o]?)?`, "i"));
    if (!m) continue;
    const de = numero(m[1], m[2]);
    const ate = m[3] ? numero(m[3], m[4]) : de;
    out.push(compararNumero(de, ate) <= 0 ? { de, ate } : { de: ate, ate: de });
  }
  return out;
}

// -----------------------------------------------------------------------------
// Referência no título do tópico
// -----------------------------------------------------------------------------

const SIGLAS = ["CPC", "CPP", "CP", "CC", "CF", "CLT", "CTN", "CDC", "ECA", "LINDB"];

/**
 * Descobre qual lei e quais artigos o tópico cobra. Usa o título do pai
 * quando o tópico é um item de uma lista (ex.: trechos das NSCGJ).
 */
export function lerReferencia(titulo: string, tituloPai?: string | null): ReferenciaLei | null {
  const contexto = `${titulo} ${tituloPai ?? ""}`;

  let lei: ChaveLei | null = null;
  const parenteses = titulo.match(/\(([A-Z]{2,5})(?:\/\d{2})?,\s*arts?\./);
  const lnum = contexto.match(/(?:Lei|Decreto-Lei|Resolu[cç][aã]o|LC)\s*(?:Complementar\s*)?(?:n[.º°o]*\s*)?(\d{1,2}\.\d{3}|\d{2,5})\s*(?:\/|,\s*de\s*\d{1,2}\/\d{1,2}\/)\s*(\d{2,4})/i);
  if (parenteses && SIGLAS.includes(parenteses[1])) lei = { tipo: "sigla", valor: parenteses[1] };
  else if (/\bTomo\s+I\b|Corregedoria|NSCGJ/i.test(contexto)) lei = { tipo: "nscgj" };
  else if (lnum) lei = { tipo: "numero", valor: lnum[1].replace(/\./g, "") };
  else {
    const sigla = SIGLAS.find((s) => new RegExp(`\\b${s}\\b`).test(titulo));
    if (sigla) lei = { tipo: "sigla", valor: sigla };
  }
  if (!lei) return null;

  // a lista de artigos: depois de "arts."/"artigos" até fechar o parêntese ou começar "da Lei"
  const m = titulo.match(/\b(?:arts?\.|artigos?)\s*([^()]*?)(?:\)|\s+d[ao]s?\s+(?:Lei|Decreto|Resolu|Constitui|C[oó]digo)|$)/i);
  const intervalos = m ? lerListaArtigos(m[1]) : [];
  return { lei, intervalos: intervalos.length > 0 ? intervalos : null };
}

function soDigitos(s: string) {
  return s.replace(/\D/g, "");
}

/** Encontra, entre as leis cadastradas, a que a referência aponta. */
export function acharLei<T extends { sigla: string | null; titulo: string }>(chave: ChaveLei, leis: readonly T[]): T | null {
  if (chave.tipo === "nscgj") return leis.find((l) => /NSCGJ|Corregedoria/i.test(`${l.sigla ?? ""} ${l.titulo}`)) ?? null;
  if (chave.tipo === "sigla") {
    const v = chave.valor;
    return (
      leis.find((l) => (l.sigla ?? "").toUpperCase().split(/[\s/]/)[0] === v) ??
      leis.find((l) => new RegExp(`\\b${v}\\b`).test(l.titulo)) ??
      null
    );
  }
  // número: compara só os dígitos de cada número que aparece no título/sigla
  return (
    leis.find((l) =>
      [...`${l.sigla ?? ""} ${l.titulo}`.matchAll(/\d{1,2}\.\d{3}|\d{2,5}/g)].some((x) => soDigitos(x[0]) === chave.valor),
    ) ?? null
  );
}

// -----------------------------------------------------------------------------
// Recorte do texto
// -----------------------------------------------------------------------------

const RE_ARTIGO = new RegExp(String.raw`^(?:Art\.?|Artigo)\s*(\d{1,3}(?:\.\d{3})*)(?:-([A-Z])\b)?\s*(?:o\b|º|°)?\s*[.\-–—]?\s*`);
const RE_ESTRUTURA = /^(PARTE|LIVRO|T[ÍI]TULO|CAP[ÍI]TULO|SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O)\b/i;
const NIVEL: Record<string, number> = { PARTE: 0, LIVRO: 1, TITULO: 2, CAPITULO: 3, SECAO: 4, SUBSECAO: 5 };
const RE_DISPOSITIVO = /^(§|Par[áa]grafo\s+[úu]nico|[IVXLC]+\s*[-–—.]|[a-z]\)|\d{1,2}\s*[-–.)]\s|Pena\b)/;
/** notas de rodapé e marcadores de trecho das NSCGJ */
const RE_RUIDO =
  /^(\d{1,3}\s+(Provs?\.|Comunicados?|Lei\b|Res\.|Portaria|Decreto)|\(?Vide\b|Mensagem de veto|Texto compilado|Vig[êe]ncia$|Presid[êe]ncia da Rep[úu]blica|Casa Civil|Secretaria-Geral|Subchefia|(?:[A-ZÀ-Ú]\s){3,}[A-ZÀ-Ú]$|-\s+(?:Inciso|§|Par[áa]grafo|Al[íi]nea|Artigo|Item|Caput|Vide)\b)/i;
/** marcador de trecho das NSCGJ: "— Capítulo IV, Seção III (art. 196) —" */
const RE_MARCADOR = /^—\s*(.*?)\s*—$/;
const RE_ANOTACAO = /\s*\((?:Reda[çc][ãa]o dada|Inclu[íi]d[oa]|Acrescentad[oa]|Renumerad[oa]|Vide|Vig[êe]ncia|Promulga[çc][ãa]o|Regulamento|Produ[çc][ãa]o de efeito)[^)]*\)|\s*\(NR\)/gi;

function nivel(linha: string): number | null {
  if (RE_MARCADOR.test(linha)) return 3;
  const m = linha.match(RE_ESTRUTURA);
  if (!m) return null;
  const k = m[1]
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase();
  return NIVEL[k] ?? null;
}

/** Linha que parece título (de estrutura ou rubrica), não texto normativo. */
function pareceTitulo(l: string) {
  if (nivel(l) !== null) return true;
  if (RE_DISPOSITIVO.test(l) || RE_ARTIGO.test(l)) return false;
  return l.length <= 120 && !/[.;:,]$/.test(l);
}

function limpar(l: string) {
  const sem = l.replace(RE_ANOTACAO, "").trim();
  return sem.length > 0 ? sem : l;
}

function tipoDe(l: string): TipoDispositivo {
  if (/^(§|Par[áa]grafo\s+[úu]nico)/i.test(l)) return "paragrafo";
  if (/^[IVXLC]+\s*[-–—.]/.test(l)) return "inciso";
  if (/^[a-z]\)/.test(l)) return "alinea";
  if (/^\d{1,2}\s*[-–.)]\s/.test(l)) return "item";
  if (/^Pena\b/.test(l)) return "pena";
  if (pareceTitulo(l)) return "rubrica";
  return "texto";
}

interface ArtigoBruto {
  numero: NumeroArtigo;
  inicio: number;
  fim: number;
  preambulo: string[];
  pilha: string[];
}

/**
 * Lista os artigos do texto, cada um com o seu trecho de linhas. Repetições
 * (ex.: o ADCT recomeça a numeração depois da CF) ficam de fora: vale a
 * primeira ocorrência.
 */
function indexar(texto: string): { linhas: string[]; artigos: ArtigoBruto[] } {
  const linhas = texto
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !RE_RUIDO.test(l));
  const inicios: { i: number; numero: NumeroArtigo }[] = [];
  linhas.forEach((l, i) => {
    const m = l.match(RE_ARTIGO);
    if (m) inicios.push({ i, numero: numero(m[1], m[2]) });
  });

  const artigos: ArtigoBruto[] = [];
  const vistos = new Set<string>();
  const pilha: (string | undefined)[] = [];
  let cursor = 0;
  for (let k = 0; k < inicios.length; k++) {
    const { i, numero: num } = inicios[k];
    let fim = k + 1 < inicios.length ? inicios[k + 1].i : linhas.length;
    // títulos no fim do trecho pertencem ao próximo artigo
    while (fim - 1 > i && pareceTitulo(linhas[fim - 1])) fim--;

    const preambulo = linhas.slice(cursor, i);
    // atualiza a pilha de cabeçalhos com o que veio antes deste artigo
    for (let j = 0; j < preambulo.length; j++) {
      const nv = nivel(preambulo[j]);
      if (nv === null) continue;
      let t = preambulo[j].replace(RE_MARCADOR, "$1");
      const prox = preambulo[j + 1];
      // "CAPÍTULO I" + "DA COMPETÊNCIA" na linha seguinte
      const curto = t.split(/\s+/).length <= 3;
      const nomeDaEstrutura =
        !!prox &&
        nivel(prox) === null &&
        pareceTitulo(prox) &&
        (j + 1 < preambulo.length - 1 || /^[A-ZÁÉÍÓÚÂÊÔÃÕÇ\s,-]+$/.test(prox) || /^(D[aeo]s?\b|Disposi)/.test(prox));
      if (curto && nomeDaEstrutura) {
        t = `${t} · ${prox}`;
        j++;
      }
      pilha[nv] = t;
      pilha.length = nv + 1;
    }

    const chave = `${num.n}-${num.s}`;
    if (!vistos.has(chave)) {
      vistos.add(chave);
      artigos.push({ numero: num, inicio: i, fim, preambulo, pilha: pilha.filter((x): x is string => !!x) });
    }
    cursor = fim;
  }
  return { linhas, artigos };
}

function dentro(x: NumeroArtigo, iv: IntervaloArtigos) {
  // artigo sozinho ("art. 121"): só ele, sem os -A, -B que vêm depois
  if (compararNumero(iv.de, iv.ate) === 0) return compararNumero(x, iv.de) === 0;
  if (compararNumero(x, iv.de) < 0) return false;
  // "art. 42 a 53" inclui o 53-A
  if (x.n < iv.ate.n) return true;
  if (x.n > iv.ate.n) return false;
  return iv.ate.s === "" || x.s <= iv.ate.s;
}

/**
 * Recorta os artigos pedidos. Com `intervalos` null devolve a lei inteira, mas
 * só se ela for curta (`maxArtigosLeiInteira`); senão devolve null.
 */
export function recortar(texto: string, intervalos: IntervaloArtigos[] | null, maxArtigosLeiInteira = 60): ArtigoRecortado[] | null {
  const { linhas, artigos } = indexar(texto);
  if (intervalos === null && artigos.length > maxArtigosLeiInteira) return null;
  const escolhido = (a: ArtigoBruto) => intervalos === null || intervalos.some((iv) => dentro(a.numero, iv));

  const out: ArtigoRecortado[] = [];
  let anteriorEscolhido = false;
  let pilhaAnterior: string[] = [];
  for (const a of artigos) {
    const ok = escolhido(a);
    if (!ok) {
      anteriorEscolhido = false;
      continue;
    }
    // cabeçalhos: no começo de um trecho, a pilha toda; no meio, só o que mudou
    const cabecalhos = !anteriorEscolhido ? a.pilha.filter((_, i) => i >= Math.max(0, a.pilha.length - 3)) : a.pilha.filter((c) => !pilhaAnterior.includes(c));
    // rubrica: a linha logo antes do artigo, quando é um título solto (não da estrutura)
    const ultima = a.preambulo[a.preambulo.length - 1];
    const rubrica =
      ultima && nivel(ultima) === null && pareceTitulo(ultima) && !a.pilha.some((c) => c.includes(ultima)) ? limpar(ultima) : null;

    const corpo = linhas.slice(a.inicio, a.fim);
    const caput = limpar(corpo[0].replace(RE_ARTIGO, "")).replace(/^[-–—]\s*/, "");
    const dispositivos: Dispositivo[] = [{ tipo: "caput", texto: caput }];
    for (const l of corpo.slice(1)) dispositivos.push({ tipo: tipoDe(l), texto: limpar(l) });

    out.push({ rotulo: rotuloArtigo(a.numero), numero: a.numero, cabecalhos, rubrica, dispositivos });
    anteriorEscolhido = true;
    pilhaAnterior = a.pilha;
  }
  return out;
}
