import { useState, useRef } from "react";
import { NavLink, Link } from "react-router-dom";
import { Arrow } from "./Common";
export const links = [
  ["/", "Trang chủ"],
  ["/gioi-thieu", "Giới thiệu"],
  ["/tin-tuc", "Tin tức"],
  ["/admin", "Quản trị"],
];
export function Brand() {
  return (
    <Link className="brand" to="/">
      VIMARU<span>.</span>
    </Link>
  );
}
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  return (
    <header
      className="topbar dark"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Brand />
      <button
        ref={toggle}
        type="button"
        aria-controls="site-nav"
        aria-expanded={open}
        aria-label={open ? "Đóng menu" : "Mở menu"}
        className="toggle"
        onClick={() => setOpen(!open)}
      >
        <i />
        <i />
      </button>
      <nav id="site-nav" aria-label="Điều hướng chính" className={open ? "open" : ""}>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} onClick={() => setOpen(false)}>
            {label}
            {to === "/admin" && <Arrow up />}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
