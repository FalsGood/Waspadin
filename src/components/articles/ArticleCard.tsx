import React from "react";
import { ArticleItem, getValidArticleSource } from "@/data/articles";
import { ExternalLink, Globe } from "lucide-react";

interface ArticleCardProps {
  article: ArticleItem;
}

function getSourceLabelStyle(jenisSumber: string): string {
  if (jenisSumber === "Instansi resmi") {
    return "text-[#0E4A4B]";
  }
  if (jenisSumber === "Media mengutip instansi") {
    return "text-[#475569]";
  }
  return "text-[#64748B]";
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const source = getValidArticleSource(article.url, article.id);

  return (
    <article className="bg-white rounded-lg p-5 border border-[#DEDAD0] flex flex-col justify-between space-y-4 interactive-lift hover:border-[#0E4A4B]/45 hover:shadow-md">
      <div className="space-y-3">
        {/* Jenis Sumber & Kategori tanpa kotak pastel */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className={`font-bold ${getSourceLabelStyle(article.jenis_sumber)}`}>
            {article.jenis_sumber}
          </span>
          <span className="font-medium text-[#64748B]">
            {article.kategori}
          </span>
        </div>

        {/* Judul Artikel */}
        <h3 className="font-extrabold text-base text-[#0F172A] leading-snug">
          {article.judul}
        </h3>

        {/* Ringkasan */}
        <p className="text-xs text-[#475569] leading-relaxed">
          {article.ringkasan}
        </p>
      </div>

      {/* Nama Sumber, Domain Singkat, dan Tombol Baca di Sumber */}
      <div className="pt-3 border-t border-[#ECE9DF] space-y-3">
        <div className="space-y-0.5">
          <p className="text-xs font-bold text-[#0F172A]">{article.sumber}</p>
          {source && (
            <p className="text-[11px] text-[#64748B] flex items-center gap-1">
              <Globe className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
              <span>{source.domain}</span>
            </p>
          )}
        </div>

        {source && (
          <a
            href={source.validUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2 px-3 rounded-lg border border-[#D4D0C3] text-[#0E4A4B] hover:bg-[#E6F3F3] hover:border-[#0E4A4B]/40 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4A4B]"
          >
            <span>Baca di sumber</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
};
