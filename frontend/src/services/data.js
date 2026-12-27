import { createContext, useEffect, useState } from "react";
import { api } from "./api";

export const SchoolContext = createContext(null);

function useRequest(key, fetchData) {
  const [version, setVersion] = useState(0);
  const [state, setState] = useState({});
  useEffect(() => {
    let current = true;
    fetchData(key)
      .then((data) => {
        if (current) setState({ key, version, data });
      })
      .catch((error) => {
        if (current) setState({ key, version, error });
      });
    return () => {
      current = false;
    };
  }, [key, version, fetchData]);
  if (state.key !== key || state.version !== version) return { loading: true };
  return { ...state, retry: () => setVersion((v) => v + 1) };
}

export const usePages = () => useRequest("pages", api.getPages);
export const useArticle = (id) => useRequest(id, api.getNewsById);
const getNews = (query) => api.getNews(JSON.parse(query).params);
export const useNews = (params, revision = 0) =>
  useRequest(JSON.stringify({ params, revision }), getNews);

// API không có endpoint danh mục. Lấy đủ các trang để không bỏ sót nhóm tin cũ.
async function getArchive() {
  const { items, pagination } = await api.getNews({ limit: 100 });
  for (let page = 2; page <= pagination.totalPages; page++) {
    items.push(...(await api.getNews({ page, limit: 100 })).items);
  }
  return items;
}
export const useArchive = () => useRequest("archive", getArchive);
export const categories = (items) => [
  ...new Set(items?.map((item) => item.category).filter(Boolean)),
];

export function dateOf(value) {
  return new Date(value).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  });
}
