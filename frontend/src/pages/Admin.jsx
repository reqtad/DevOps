import { useState } from "react";
import { api } from "../services/api";
import { dateOf, useNews } from "../services/data";
import { Status, Label, Photo } from "../components/Common";
import { Pagination } from "../components/NewsCard";
import { NewsForm, LoginForm, ConfirmDialog } from "../components/AdminForms";

const storageKey = "vimaru-admin-jwt";

function Manager({ token, logout }) {
  const [editing, edit] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [notice, notify] = useState(null);
  const [busy, setBusy] = useState(false);
  const [page, setPage] = useState(1);
  const [formKey, resetForm] = useState(0);
  const [version, refresh] = useState(0);
  const request = useNews({ page, limit: 10 }, version);
  function showEditor(item) {
    edit(item);
    notify(null);
    window.scrollTo(0, 0);
  }
  async function write(operation, message) {
    setBusy(true);
    try {
      await operation();
      if (deleting && request.data?.items.length === 1) setPage((p) => Math.max(1, p - 1));
      if (!editing && !deleting) setPage(1);
      if (!deleting || deleting.id === editing?.id) {
        edit(null);
        resetForm((v) => v + 1);
      }
      refresh((v) => v + 1);
      notify({ message });
    } catch (error) {
      if (error.status === 401) return logout("Phiên đã hết hạn. Vui lòng đăng nhập lại.");
      notify({ error: true, message: "Không thể lưu thay đổi. Vui lòng thử lại." });
    } finally {
      setBusy(false);
      setDeleting(null);
      window.scrollTo(0, 0);
    }
  }
  function save(payload) {
    if (editing)
      return write(() => api.updateNews(editing.id, payload, token), "Đã cập nhật tin tức.");
    return write(() => api.createNews(payload, token), "Đã thêm tin tức mới.");
  }
  return (
    <>
      <div className="list-header">
        <h1>
          Quản trị <em>tin tức</em>
        </h1>
        <button className="inline" disabled={busy} onClick={() => logout()}>
          Đăng xuất
        </button>
      </div>
      {notice && <p role={notice.error ? "alert" : "status"}>{notice.message}</p>}
      <div className="manage">
        <NewsForm
          key={editing?.id ?? formKey + "new"}
          item={editing}
          busy={busy}
          cancel={() => showEditor(null)}
          save={save}
        />
        <section className="records">
          <h2>Danh sách bài viết</h2>
          <Status request={request} />
          {request.data?.items.map((item) => (
            <article key={item.id}>
              <span className="kicker">
                {item.category} · {dateOf(item.publishedAt)}
              </span>
              <h3>{item.title}</h3>
              <div>
                <button disabled={busy} onClick={() => showEditor(item)}>
                  Sửa
                </button>
                <button disabled={busy} onClick={() => setDeleting(item)}>
                  Xóa
                </button>
              </div>
            </article>
          ))}
          <Pagination data={request.data?.pagination} onChange={setPage} />
        </section>
      </div>
      {deleting && (
        <ConfirmDialog
          item={deleting}
          busy={busy}
          cancel={() => setDeleting(null)}
          remove={() => write(() => api.deleteNews(deleting.id, token), "Đã xóa tin tức.")}
        />
      )}
    </>
  );
}

export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem(storageKey));
  const [message, setMessage] = useState("");
  function logout(text = "") {
    sessionStorage.removeItem(storageKey);
    setToken(null);
    setMessage(text);
  }
  function login(jwt) {
    sessionStorage.setItem(storageKey, jwt);
    setToken(jwt);
  }
  return (
    <section className="wrap inner admin">
      <Label>VIMARU · Quản trị</Label>
      {token ? (
        <Manager token={token} logout={logout} />
      ) : (
        <>
          <h1>
            Đăng nhập <em>quản trị</em>
          </h1>
          <div className="manage login">
            <LoginForm onLogin={login} message={message} />
            <Photo priority src="/images/about/hai-dang.webp" alt="Hải đăng bên bờ biển" />
          </div>
        </>
      )}
    </section>
  );
}
