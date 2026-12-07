import artikelWaspadinData from "./artikel-waspadin.json";

export type ArticleCategory = "Lowongan Kerja" | "Penipuan";

export interface ArticleItem {
  id: number;
  judul: string;
  kategori: ArticleCategory;
  ringkasan: string;
  sumber: string;
  jenis_sumber: string;
  instansi_rujukan: string | null;
  tanggal_terbit: string | null;
  url: string;
}

export const ARTICLES_META = {
  catatan: artikelWaspadinData.catatan,
  terakhir_dicek: artikelWaspadinData.terakhir_dicek,
};

export const ARTICLES_DATA: ArticleItem[] =
  artikelWaspadinData.artikel as ArticleItem[];

export interface ValidArticleSource {
  validUrl: string;
  domain: string;
}

/**
 * Memvalidasi URL sumber artikel (harus http atau https) dan mengambil domain singkatnya.
 * Jika URL kosong atau tidak valid, mencatat peringatan di konsol dan mengembalikan null.
 */
export function getValidArticleSource(
  url: string | null | undefined,
  articleId?: number
): ValidArticleSource | null {
  if (!url || typeof url !== "string" || url.trim() === "") {
    console.warn(`[Artikel ${articleId ?? "?"}] URL sumber kosong.`);
    return null;
  }

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      console.warn(
        `[Artikel ${articleId ?? "?"}] Protokol URL tidak didukung: ${parsed.protocol}`
      );
      return null;
    }

    const domain = parsed.hostname.replace(/^www\./i, "");
    return {
      validUrl: url,
      domain,
    };
  } catch {
    console.warn(`[Artikel ${articleId ?? "?"}] Format URL tidak valid: ${url}`);
    return null;
  }
}
