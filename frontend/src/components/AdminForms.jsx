import { useRef, useEffect, useState } from "react";
import { Arrow } from "./Common";
import { api } from "../services/api";

export function LoginForm({ onLogin, message }) {
  const [error, setError] = useState(message);
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const password = e.currentTarget.password.value;
    if (!password) return setError("Vui lòng nhập mật khẩu.");
    setBusy(true);
    try {
      onLogin((await api.adminLogin(password)).token);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Không thể kết nối dịch vụ đăng nhập."
          : "Mật khẩu không đúng. Vui lòng thử lại.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="panel" noValidate onSubmit={submit}>
      <label>
        Mật khẩu quản trị <b>*</b>
        <input type="password" name="password" autoComplete="current-password" required />
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="button" disabled={busy}>
        {busy ? "Đang đăng nhập…" : "Đăng nhập"} <Arrow />
      </button>
    </form>
  );
}

const fields = {
  title: "Tiêu đề",
  summary: "Tóm tắt",
  content: "Nội dung",
  thumbnail: "Ảnh đại diện (URL)",
  author: "Tác giả",
  category: "Danh mục",
};
export function NewsForm({ item, save, cancel, busy }) {
  const [error, setError] = useState("");
  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget,
      payload = Object.fromEntries(new FormData(form));
    for (const field of Object.keys(fields)) {
      payload[field] = payload[field].trim();
      if (form.elements[field].required && !payload[field]) {
        setError("Vui lòng nhập " + fields[field].toLowerCase() + ".");
        form.elements[field].focus();
        return;
      }
    }
    setError("");
    save(payload);
  }
  return (
    <form className="panel editor" onSubmit={submit} noValidate>
      <h2>{item ? "Chỉnh sửa bài viết" : "Thêm bài viết"}</h2>
      {Object.entries(fields).map(([name, label]) => {
        const required = name === "title" || name === "content";
        const Control = name === "content" || name === "summary" ? "textarea" : "input";
        return (
          <label key={name}>
            {label} {required && <b>*</b>}
            <Control name={name} defaultValue={item?.[name] || ""} required={required} />
          </label>
        );
      })}
      {error && <p role="alert">{error}</p>}
      <div className="actions">
        <button disabled={busy} className="button">
          {item ? "Cập nhật" : "Thêm tin tức"}
        </button>
        {item && (
          <button type="button" disabled={busy} onClick={cancel}>
            Hủy
          </button>
        )}
      </div>
    </form>
  );
}
export function ConfirmDialog({ item, remove, cancel, busy }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="confirm-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) cancel();
      }}
    >
      <h2 id="confirm-title">Xóa bài viết?</h2>
      <p>{item.title}</p>
      <div className="actions">
        <button autoFocus onClick={cancel} disabled={busy}>
          Hủy
        </button>
        <button className="button danger" disabled={busy} onClick={remove}>
          Xác nhận xóa
        </button>
      </div>
    </dialog>
  );
}
