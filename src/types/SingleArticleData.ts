// type Root = Root2[];
import Author from "./Author";
import Launch from "./Launch";

interface SingleArticleData {
  id: number;
  title: string;
  authors: Author[];
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
  featured: boolean;
  launches: Launch[];
  events: any[];
}

export default SingleArticleData;
