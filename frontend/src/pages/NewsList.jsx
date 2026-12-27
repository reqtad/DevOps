import { useSearchParams } from "react-router-dom";
import { categories, useNews, useArchive } from "../services/data";
import { Status, Breadcrumb } from "../components/Common";
import NewsCard, { Filters, Pagination } from "../components/NewsCard";
export default function NewsList() {
  const [params, setParams] = useSearchParams();
  const search = params.get("search") || "",
    category = params.get("category") || "";
  const page = Math.max(1, parseInt(params.get("page"), 10) || 1);
  const archive = useArchive();
  const result = useNews({ search, category, page, limit: 6 });
  const items = result.data?.items;
  function change(next) {
    const query = new URLSearchParams({ search, category, ...next });
    for (const key of ["search", "category"]) if (!query.get(key)) query.delete(key);
    setParams(query, { replace: next.search !== undefined, preventScrollReset: true });
    if (next.page) window.scrollTo(0, 0);
  }
  return (
    <section className="wrap inner">
      <Breadcrumb />
      <div className="list-header">
        <h1>
          Tin tức <em>& Sự kiện</em>
        </h1>
        <label className="search">
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.6"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            placeholder="Tìm theo tiêu đề"
            aria-label="Tìm theo tiêu đề"
            value={search}
            onChange={(e) => change({ search: e.target.value })}
          />
        </label>
      </div>
      <Filters
        options={categories(archive.data)}
        value={category}
        onChange={(category) => change({ category })}
      />
      {archive.error && !result.error && <Status request={archive} />}
      <Status request={result}>
        <button className="inline" onClick={() => setParams({})}>
          Xem tất cả tin
        </button>
      </Status>
      {!!items?.length && (
        <>
          <NewsCard item={items[0]} lead />
          <div className="stories">
            {items.slice(1).map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
          <Pagination data={result.data.pagination} onChange={(page) => change({ page })} />
        </>
      )}
    </section>
  );
}
