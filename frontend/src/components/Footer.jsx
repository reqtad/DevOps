import { useContext } from "react";
import { Link } from "react-router-dom";
import { SchoolContext } from "../services/data";
import { Brand, links } from "./Navbar";
import { Label, Arrow } from "./Common";

function ContactLinks({ contact }) {
  if (!contact) return null;
  // Các volume cũ vẫn dùng tên đơn vị hành chính trước khi sắp xếp.
  const address = contact.address.replace("phường Kênh Dương, quận Lê Chân", "phường Lê Chân");
  return (
    <address>
      <span>{address}</span>
      <a href={"tel:" + contact.phone.replace(/[^+0-9]/g, "")}>{contact.phone}</a>
      <a href={"mailto:" + contact.email}>{contact.email}</a>
    </address>
  );
}
export function Contact() {
  const { data } = useContext(SchoolContext);
  if (!data) return null;
  return (
    <section className="wrap section contact" data-reveal="">
      <div>
        <Label>Liên hệ</Label>
        <h2>
          Thông tin <em>nhà trường</em>
        </h2>
      </div>
      <div>
        <ContactLinks contact={data.school.contact} />
        <a className="inline" href="https://www.vimaru.edu.vn/">
          Cổng thông tin VIMARU <Arrow up />
        </a>
      </div>
    </section>
  );
}
export default function Footer() {
  const { data } = useContext(SchoolContext);
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>
              Trường Đại học Hàng hải Việt Nam
              <br />
              Vietnam Maritime University
            </p>
          </div>
          <div>
            <h3>Điều hướng</h3>
            {links.map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Nhà trường</h3>
            <a href="https://www.vimaru.edu.vn/">
              Website chính thức <Arrow up />
            </a>
            <Link to="/gioi-thieu">Các khoa và viện</Link>
          </div>
          <div>
            <h3>Liên hệ</h3>
            <ContactLinks contact={data?.school.contact} />
          </div>
        </div>
        <div className="copyright">
          <span>© {new Date().getFullYear()} VIMARU</span>
          <span>Đồ án DevOps · Dữ liệu minh họa</span>
        </div>
      </div>
    </footer>
  );
}
