import { useEffect, useState } from "react";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import SingleArticleData from "../types/SingleArticleData";
import SingleArticle from "./SingleArticle";

const Articles = () => {
  const endpoint = "https://api.spaceflightnewsapi.net/v4/articles";
  const [articles, setArticles] = useState<SingleArticleData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const retrieveArticles = () => {
    fetch(endpoint)
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error("Non siamo riusciti a fare la chiamata");
        }
      })
      .then((data) => {
        console.log("Data", data);
        setArticles(data.results);
        setIsLoading(false);
      })
      .catch((err) => console.log("Errore!", err));
  };

  useEffect(() => {
    retrieveArticles();
  }, []);

  return (
    <Container fluid>
      <Row>
        <h1 className="text-center">Articoli scientifici</h1>
      </Row>
      <Row className="g-2">
        {isLoading ? (
          <Spinner animation="border" variant="danger" />
        ) : (
          articles.map((a) => {
            return (
              <Col xs={12} md={4} key={a.id}>
                <SingleArticle article={a} />
              </Col>
            );
          })
        )}
      </Row>
    </Container>
  );
};

export default Articles;
