import { NextRequest, NextResponse } from "next/server";

export interface LogoCandidate {
  title: string;
  imageUrl: string;
  source: string;
}

function cleanQuery(raw: string): string {
  return raw
    .replace(/\([^)]*\)/g, " ")
    .replace(/[—–|·]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchClearbitCandidates(query: string): Promise<LogoCandidate[]> {
  try {
    const res = await fetch(
      `https://autocomplete.clearbit.com/v1/companies/suggest?query=${encodeURIComponent(
        query
      )}`,
      {
        signal: AbortSignal.timeout(4500),
        headers: { Accept: "application/json" },
      }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as Array<{
      name?: string;
      domain?: string;
      logo?: string;
    }>;
    if (!Array.isArray(data)) return [];

    const results: LogoCandidate[] = [];
    for (const item of data.slice(0, 4)) {
      if (item.logo && item.name) {
        results.push({
          title: item.name,
          imageUrl: item.logo,
          source: "Clearbit",
        });
      }
      if (item.domain && item.name) {
        results.push({
          title: `${item.name} (${item.domain})`,
          imageUrl: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(
            item.domain
          )}&sz=128`,
          source: "Google Favicon",
        });
      }
    }
    return results;
  } catch {
    return [];
  }
}

async function fetchWikipediaCandidates(
  lang: "es" | "en",
  query: string
): Promise<LogoCandidate[]> {
  try {
    const params = new URLSearchParams({
      action: "query",
      format: "json",
      generator: "search",
      gsrsearch: query,
      gsrlimit: "4",
      prop: "pageimages",
      piprop: "thumbnail",
      pithumbsize: "240",
      origin: "*",
    });
    const res = await fetch(
      `https://${lang}.wikipedia.org/w/api.php?${params.toString()}`,
      {
        signal: AbortSignal.timeout(4500),
        headers: {
          Accept: "application/json",
          "User-Agent": "LinkedInProfileStudio/1.0",
        },
      }
    );
    if (!res.ok) return [];
    const json = (await res.json()) as {
      query?: {
        pages?: Record<
          string,
          {
            title?: string;
            index?: number;
            thumbnail?: { source?: string };
          }
        >;
      };
    };
    const pages = Object.values(json.query?.pages ?? {}).sort(
      (a, b) => (a.index ?? 99) - (b.index ?? 99)
    );
    const out: LogoCandidate[] = [];
    for (const page of pages) {
      if (page.thumbnail?.source && page.title) {
        out.push({
          title: page.title,
          imageUrl: page.thumbnail.source,
          source: lang === "es" ? "Wikipedia ES" : "Wikipedia EN",
        });
      }
    }
    return out;
  } catch {
    return [];
  }
}

export async function GET(request: NextRequest) {
  const rawQuery = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (!rawQuery || rawQuery.length > 120) {
    return NextResponse.json(
      { error: "Ingresá un nombre válido de institución o empresa." },
      { status: 400 }
    );
  }

  const normalized = cleanQuery(rawQuery) || rawQuery;

  const [clearbit, wikiEs, wikiEn] = await Promise.all([
    fetchClearbitCandidates(normalized),
    fetchWikipediaCandidates("es", normalized),
    fetchWikipediaCandidates("en", normalized),
  ]);

  const candidates: LogoCandidate[] = [];
  const seen = new Set<string>();

  const pushUnique = (item: LogoCandidate) => {
    if (!seen.has(item.imageUrl)) {
      seen.add(item.imageUrl);
      candidates.push(item);
    }
  };

  // Si el usuario escribió un dominio directo (ej: uba.ar o whoi.edu), priorizar su favicon HD
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(rawQuery)) {
    pushUnique({
      title: rawQuery,
      imageUrl: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(
        rawQuery
      )}&sz=128`,
      source: "Google Favicon",
    });
  }

  for (const item of [...clearbit, ...wikiEs, ...wikiEn]) {
    pushUnique(item);
    if (candidates.length >= 8) break;
  }

  return NextResponse.json({ candidates });
}
