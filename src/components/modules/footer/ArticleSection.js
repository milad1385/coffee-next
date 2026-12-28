import React from "react";
import Article from "./Article";
import styles from "./footer.module.css";
import ArticleModel from "@/models/Article";

async function ArticleSection() {
  const articles = await ArticleModel.find({})
    .limit(4)
    .sort({ createdAt: -1 })
    .lean();

  return (
    <section>
      <h4 className={styles.articles}>جدیدترین نوشته ها</h4>
      <Article
        href={`/blog/${articles?.[0]?.slug}`}
        date={new Date(articles?.[0]?.createdAt).toLocaleDateString("fa-IR", {
          day: "numeric",
          month: "long",
        })}
        comments={"..." + articles?.[0]?.shortDesc.slice(0, 25)}
        img={articles?.[0]?.cover}
        title={articles?.[0]?.title.slice(0 , 30)}
      />

      <hr />

      {articles.slice(1, 4).map((article) => (
        <Article
          href={`/blog/${article.slug}`}
          date={new Date(article?.createdAt).toLocaleDateString("fa-IR", {
            day: "numeric",
            month: "long",
          })}
          comments={"..." + article?.shortDesc.slice(0, 25)}
          img={article.cover}
          title={article?.title.slice(0 , 30)}
          key={article._id}
        />
      ))}
    </section>
  );
}

export default ArticleSection;
