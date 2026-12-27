import { Link } from "react-router-dom";
export function Arrow({ up = false }) {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="18"
      viewBox="0 0 22 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
    >
      <path d={up ? "M4 16 18 2M5 2h13v13" : "M0 9h20m-7-7 7 7-7 7"} />
    </svg>
  );
}
export function Action({ to, children, primary = false }) {
  return (
    <Link to={to} className={primary ? "button" : "inline"}>
      {children}
      <Arrow up={!primary} />
    </Link>
  );
}
export function Label({ children }) {
  return <span className="label">{children}</span>;
}
export function Breadcrumb({ current }) {
  return (
    <nav aria-label="Đường dẫn" className="crumb">
      <Link to="/">Trang chủ</Link> /{" "}
      {current ? (
        <>
          <Link to="/tin-tuc">Tin tức</Link> / {current}
        </>
      ) : (
        "Tin tức"
      )}
    </nav>
  );
}
export function Status({ request, children }) {
  if (request.loading)
    return (
      <div role="status" aria-label="Đang tải" className="skeleton">
        <i />
        <i />
        <i />
      </div>
    );
  if (request.error)
    return (
      <div className="notice" role="alert">
        <p>
          {request.error.status === 404
            ? "Không tìm thấy bài viết."
            : "Không thể tải dữ liệu. Vui lòng kiểm tra kết nối."}
        </p>
        <button type="button" className="inline" onClick={request.retry}>
          Thử lại
        </button>
      </div>
    );
  if (request.data?.items?.length === 0 || request.data?.length === 0)
    return (
      <div role="status" className="notice">
        <p>Không tìm thấy tin tức phù hợp.</p>
        {children}
      </div>
    );
  return null;
}
export function Photo({ src, alt = "", priority = false }) {
  if (!src || !/^(?:https?:\/\/|\/(?!\/)|images\/)/i.test(src)) return null;
  return (
    <div key={src} className="photo">
      <img
        alt={alt}
        src={src.startsWith("images/") ? "/" + src : src}
        loading={priority ? "eager" : "lazy"}
        onError={(e) => {
          e.currentTarget.parentElement.hidden = true;
        }}
        onLoad={(e) => {
          e.currentTarget.parentElement.hidden = false;
        }}
      />
    </div>
  );
}
