import { useParams, useLocation } from "react-router-dom";
import { useArticle, dateOf } from "../services/data";
import { Breadcrumb, Status, Label, Action, Photo } from "../components/Common";

export default function NewsDetail() {
  const { id } = useParams();
  const request = useArticle(id);
  const item = request.data;
  const { state } = useLocation();
  return (
    <article className="wrap inner">
      <Breadcrumb current={item?.category || "Bài viết"} />
      <Status request={request} />
      {item && (
        <>
          <div className="detail">
            <Photo priority src={item.thumbnail} />
            <div>
              <Label>{item.category || "Tin tức"}</Label>
              <h1>{item.title}</h1>
              <div className="byline">
                {item.author} · Đăng ngày{" "}
                <time dateTime={item.publishedAt}>{dateOf(item.publishedAt)}</time>
              </div>
              {item.summary && <p>{item.summary}</p>}
            </div>
          </div>
          <div className="article">{item.content}</div>
        </>
      )}
      <div className="back">
        <Action to={"/tin-tuc" + (state?.list || "")}>Quay lại danh sách tin tức</Action>
      </div>
    </article>
  );
}
