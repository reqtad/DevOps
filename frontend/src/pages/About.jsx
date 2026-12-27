import { useContext } from "react";
import { SchoolContext } from "../services/data";
import { Status, Action, Label, Photo } from "../components/Common";
import { Contact } from "../components/Footer";
export default function About() {
  const request = useContext(SchoolContext);
  if (!request.data)
    return (
      <div className="wrap section">
        <Status request={request} />
      </div>
    );
  const { school, faculties, institutes } = request.data;
  return (
    <>
      <section className="dark identity">
        <div className="wrap split">
          <div>
            <Label>{school.englishName}</Label>
            <h1>
              Trường Đại học
              <br />
              <em>Hàng hải Việt Nam</em>
            </h1>
            <p>{school.slogan}</p>
            <Action to="/tin-tuc">Tin tức nhà trường</Action>
          </div>
          <Photo priority src="/images/about/hai-dang.webp" alt="Ngọn hải đăng bên bờ biển" />
        </div>
      </section>
      <section className="wrap split section history" data-reveal="">
        <Photo src="/images/about/cang-bien.webp" alt="Cần cẩu cảng biển trong nắng chiều" />
        <div>
          <Label>Thành lập ngày {school.founded}</Label>
          <h2>
            Lịch sử <em>hình thành</em>
          </h2>
          <p>{school.history}</p>
        </div>
      </section>
      <section className="dark section" data-reveal="">
        <div className="wrap split">
          <div>
            <h2>Sứ mệnh</h2>
            <p>{school.mission}</p>
          </div>
          <div>
            <h2>Tầm nhìn</h2>
            <p>{school.vision}</p>
          </div>
        </div>
      </section>
      <section className="wrap section schools" data-reveal="">
        <Label>Đào tạo</Label>
        <h2>
          Các khoa <em>chuyên môn</em>
        </h2>
        {faculties.map((f) => (
          <div className="faculty" key={f.id}>
            <h3>{f.name}</h3>
            <p>{f.description}</p>
          </div>
        ))}
      </section>
      <section className="dark feature" data-reveal="">
        <div>
          <Label>VIMARU</Label>
          <h2>
            Viện &amp; <em>Trung tâm</em>
          </h2>
          <ul>
            {institutes.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
        <Photo src="/images/about/van-tai.webp" alt="Tàu vận tải trên biển" />
      </section>
      <Contact />
    </>
  );
}
