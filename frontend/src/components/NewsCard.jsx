import { Link, useLocation } from "react-router-dom";
import { Photo, Arrow } from "./Common";
import { dateOf } from "../services/data";

export function Filters({ options, value, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Lọc danh mục">
      {["", ...options].map((cat) => (
        <button key={cat} aria-pressed={cat === value} onClick={() => onChange(cat)}>
          {cat || "Tất cả"}
        </button>
      ))}
    </div>
  );
}
export function Pagination({ data, onChange }) {
  if (!data || data.totalPages <= 1) return null;
  const { page, totalPages } = data;
  return (
    <nav aria-label="Phân trang" className="pager">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Trước
      </button>
      Trang {page} / {totalPages}
      <button disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
        Sau
      </button>
    </nav>
  );
}
export default function NewsCard({ item, lead = false }) {
  const { pathname, search } = useLocation();
  return (
    <article data-reveal="" className={lead ? "story lead" : "story"}>
      <Link to={"/tin-tuc/" + item.id} state={{ list: pathname === "/tin-tuc" ? search : "" }}>
        <Photo src={item.thumbnail} priority={lead} />
        <div className="story-body">
          <div className="meta">
            <span>{item.category}</span>
            <time dateTime={item.publishedAt}>{dateOf(item.publishedAt)}</time>
          </div>
          <h3>{item.title}</h3>
          {lead && (
            <>
              <p>{item.summary}</p>
              <span className="inline">
                Đọc bài viết <Arrow up />
              </span>
            </>
          )}
        </div>
      </Link>
    </article>
  );
}
