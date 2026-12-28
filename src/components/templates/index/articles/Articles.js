import Article from "@/models/Article";
import styles from "./articles.module.css";
import ArticleList from "./ArticleList";

const Articles = async () => {
  const articles = await Article.find({}).populate("author", "name").lean();

  return (
    <div className={styles.container}>
      <div className={styles.title_container}>
        <p className={styles.title}>مقالات ما</p>
        <span className={styles.description}>دانستنی های جذاب دنیای قهوه</span>
      </div>
      <ArticleList articles={JSON.parse(JSON.stringify(articles))} />
    </div>
  );
};

export default Articles;
