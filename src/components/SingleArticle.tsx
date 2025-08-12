import SingleArticleData from "../types/SingleArticleData";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

interface SingleArticleProps {
  article: SingleArticleData;
}

// id: number;
//   title: string;
//   authors: Author[];
//   url: string;
//   image_url: string;
//   news_site: string;
//   summary: string;
//   published_at: string;
//   updated_at: string;
//   featured: boolean;
//   launches: Launch[];
//   events: any[];

const SingleArticle = ({ article }: SingleArticleProps) => {
  console.log("article.authors", article.authors);
  return (
    <>
      <Card>
        <Card.Img variant="top" src={article.image_url} />
        <Card.Body>
          <Card.Title>{article.title}</Card.Title>
          <Card.Text>
            <span className="fw-bold">Author</span>
            {": " + article.authors[0].name}
          </Card.Text>
          <Card.Text className="text-truncate">{article.summary}</Card.Text>
          <Link className="btn btn-primary" to={"/article/" + article.id}>
            See more
          </Link>
        </Card.Body>
      </Card>
    </>
  );
};

export default SingleArticle;
