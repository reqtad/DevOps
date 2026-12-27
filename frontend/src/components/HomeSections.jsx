import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { categories, dateOf, SchoolContext } from "../services/data";
import { Action, Arrow, Label, Photo, Status } from "./Common";
import NewsCard, { Filters } from "./NewsCard";

const topics = [
  "Đào tạo",
  "Nghiên cứu khoa học",
  "Công nghệ hàng hải",
  "Logistics",
  "Hợp tác quốc tế",
  "Hoạt động sinh viên",
];
export function Hero() {
  return (
    <>
      <section className="hero dark">
        <svg className="swell" aria-hidden="true" viewBox="0 0 1600 900" preserveAspectRatio="none">
          {Array.from({ length: 22 }, (_, i) => (
            <path
              key={i}
              d={
                "M -100 " +
                (720 + 12 * i) +
                " C 480 " +
                (560 + i * 21) +
                ", 610 " +
                (1200 - i * 10) +
                ", 960 " +
                (480 + i * 10) +
                " S 1500 " +
                (430 - i * 16) +
                ", 1730 " +
                (40 + i * 14)
              }
            />
          ))}
        </svg>
        <div className="hero-copy">
          <Label>Trường Đại học Hàng hải Việt Nam</Label>
          <h1>
            Tri thức <i>&amp;</i>
            <br />
            <em>Đại dương</em>
          </h1>
          <p>Nơi kết nối tri thức, công nghệ và khát vọng vươn ra biển lớn.</p>
          <div className="actions">
            <Action primary to="/tin-tuc">
              Khám phá tin tức
            </Action>
            <Action to="/gioi-thieu">Tìm hiểu về trường</Action>
          </div>
        </div>
        <div className="plate">
          <Photo priority src="/images/hero/canh-buom.webp" alt="Thuyền buồm đón nắng trên biển" />
          <span>Vietnam Maritime University</span>
        </div>
      </section>
      <div className="strip">
        {topics.map((topic) => (
          <span key={topic}>{topic}</span>
        ))}
      </div>
    </>
  );
}

export function FeaturedNews({ request }) {
  const [filter, setFilter] = useState("");
  const items = request.data?.filter((n) => !filter || n.category === filter).slice(0, 6);
  return (
    <section className="section wrap" data-reveal="">
      <div className="intro">
        <div>
          <Label>Bản tin VIMARU</Label>
          <h2>
            Tin tức <em>nổi bật</em>
          </h2>
        </div>
        <p>
          Từ giảng đường đến cảng biển, theo dõi những hoạt động mới trong đào tạo, nghiên cứu và
          hợp tác của Nhà trường.
        </p>
      </div>
      <Filters options={categories(request.data)} value={filter} onChange={setFilter} />
      <Status request={request} />
      <div className={"stories gallery count-" + items?.length}>
        {items?.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>
      <Action to="/tin-tuc">Tất cả tin tức</Action>
    </section>
  );
}

export function AboutSection() {
  const request = useContext(SchoolContext);
  return (
    <section className="feature about dark" data-reveal="">
      <Photo src="/images/about/van-tai.webp" alt="Tàu hàng giữa biển xanh" />
      <div>
        <Label>Giới thiệu nhà trường</Label>
        <h2>
          Hành trình
          <br />
          <em>kiến tạo tri thức</em>
        </h2>
        <Status request={request} />
        {request.data && <p>{request.data.school.mission}</p>}
        <Action to="/gioi-thieu">Tìm hiểu thêm</Action>
      </div>
    </section>
  );
}
const covers = {
  "Sự kiện": "su-kien",
  "Tuyển sinh": "tuyen-sinh",
  "Hoạt động sinh viên": "sinh-vien",
  "Hợp tác quốc tế": "quoc-te",
};
export function CategorySection({ items }) {
  const topics = categories(items).slice(0, 4);
  if (!topics.length) return null;
  return (
    <section className="wrap section topics" data-reveal="">
      <Label>Danh mục tin tức</Label>
      <h2>
        Lĩnh vực <em>nổi bật</em>
      </h2>
      <div className="topic-grid">
        {topics.map((name, index) => {
          const cover = Object.hasOwn(covers, name)
            ? "/images/categories/" + covers[name] + ".webp"
            : items.find((n) => n.category === name && n.thumbnail)?.thumbnail;
          return (
            <Link key={name} to={"/tin-tuc?category=" + encodeURIComponent(name)}>
              <Photo src={cover || "/images/about/hai-dang.webp"} />
              <span className="kicker">Chủ đề 0{index + 1}</span>
              <h3>
                {name}
                <Arrow up />
              </h3>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
export function EventsSection({ items }) {
  const events = items?.filter((n) => /sự kiện|hoạt động|hội thảo/i.test(n.category)).slice(0, 4);
  if (!events?.length) return null;
  return (
    <section className="wrap section events" data-reveal="">
      <div>
        <Label>Nhịp sống VIMARU</Label>
        <h2>
          Sự kiện
          <br />
          <em>&amp; Hoạt động</em>
        </h2>
        <p>Những câu chuyện từ các sự kiện của trường và hoạt động của sinh viên.</p>
        <Action to="/tin-tuc">Xem danh sách tin</Action>
      </div>
      <div>
        {events.map((item) => (
          <Link key={item.id} to={"/tin-tuc/" + item.id}>
            <span className="kicker">Đăng ngày {dateOf(item.publishedAt)}</span>
            <h3>
              {item.title}
              <Arrow up />
            </h3>
            <p>{item.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function ExploreSection({ items }) {
  const story = items?.find(
    (n) => n.thumbnail && /hợp tác|nghiên cứu|đào tạo|khoa học/i.test(n.category),
  );
  if (!story) return null;
  return (
    <section className="feature dark explore" data-reveal="">
      <div>
        <Label>Khám phá VIMARU</Label>
        <h2>{story.title}</h2>
        <p>{story.summary}</p>
        <Action to={"/tin-tuc/" + story.id}>Đọc bài viết</Action>
      </div>
      <Photo src={story.thumbnail} />
    </section>
  );
}
