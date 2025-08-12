import { useEffect, useState } from "react";
import SingleArticleData from "../types/SingleArticleData";
import { Card, Spinner } from "react-bootstrap";
import { useParams } from "react-router-dom";

const DetailsArticle = () => {
  const { id } = useParams();
  const endpoint = "https://api.spaceflightnewsapi.net/v4/articles/" + id;
  const [details, setDetails] = useState<SingleArticleData>();
  const [isLoading, setIsLoading] = useState(true);
  const [publishDate, setPublishDate] = useState<Date | string>("");
  const [updatedDate, setUpdatedDate] = useState<Date | string>("");
  let date: Date;

  const retrieveDetails = () => {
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

        date = new Date(data.published_at);
        date.toDateString();
        // console.log("date", date);
        setPublishDate(
          date.getDate() + "/" + date.getMonth() + "/" + date.getFullYear()
        );
        console.log("date", date);
        date = new Date(data.updated_at);
        setUpdatedDate(
          date.getDate() + "/" + date.getMonth() + "/" + date.getFullYear()
        );
        setDetails(data);
        setIsLoading(false);
      })
      .catch((err) => console.log("Errore!", err));
  };

  useEffect(() => {
    retrieveDetails();
  }, []);

  //   "x": "https://x.com/Astro_Aubert",
  //                 "youtube": "",
  //                 "instagram": "",
  //                 "linkedin": "https://www.linkedin.com/in/zachary-aubert-43853b22/",
  //                 "mastodon": "",
  //                 "bluesky": ""
  return (
    <>
      {isLoading ? (
        <Spinner animation="border" variant="primary" />
      ) : (
        <Card className="m-5 p-5 pt-0 border-0">
          <Card.Img
            variant="top"
            src={details!.image_url}
            style={{ maxWidth: "500px", height: "auto" }}
            className="mx-auto"
          />
          <Card.Body>
            <Card.Title>{details!.title}</Card.Title>
            <Card.Text>
              <span className="fw-bold">Author</span>
              {": " + details!.authors[0].name}
            </Card.Text>
            {details!.authors[0].socials ? (
              <>
                <Card.Text>Author's socials:</Card.Text>
                <Card.Text>
                  {details!.authors[0].socials!.youtube
                    ? "Youtube: " + details!.authors[0].socials!.youtube
                    : ""}
                </Card.Text>
                <Card.Text>
                  {details!.authors[0].socials!.instagram
                    ? "Instagram: " + details!.authors[0].socials!.instagram
                    : ""}
                </Card.Text>
                <Card.Text>
                  {details!.authors[0].socials!.linkedin
                    ? "Linkedin: " + details!.authors[0].socials!.linkedin
                    : ""}
                </Card.Text>
                <Card.Text>
                  {details!.authors[0].socials!.mastodon
                    ? "Mastodon: " + details!.authors[0].socials!.mastodon
                    : ""}
                </Card.Text>
                <Card.Text>
                  {details!.authors[0].socials!.bluesky
                    ? "Bluesky: " + details!.authors[0].socials!.bluesky
                    : ""}
                </Card.Text>
              </>
            ) : (
              ""
            )}
            <Card.Text>Published at: {publishDate}</Card.Text>
            <Card.Text>Updated at: {updatedDate}</Card.Text>
            <Card.Text>{details!.summary}</Card.Text>
            <Card.Text>
              Check the entire article from {details!.news_site}:{" "}
              <a href={details!.url} target="blank">
                {details!.url}
              </a>
            </Card.Text>
          </Card.Body>
        </Card>
      )}
    </>
  );
};

export default DetailsArticle;
