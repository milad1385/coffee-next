import Breadcrumb from "@/components/modules/breadcrumb/Breadcrumb";
import Footer from "@/components/modules/footer/Footer";
import Navbar from "@/components/modules/navbar/Navbar";
import Pagination from "@/components/modules/product/Pagination";
import Article from "@/components/templates/index/articles/Article";
import styles from "@/styles/articles.module.css";
import ArticleModel from "@/models/Article";

const page = async ({ searchParams }) => {
  const page = searchParams.page || 1;
  const articles = await ArticleModel.find({})
    .populate("author", "name")
    .limit(6)
    .skip((page - 1) * 6)
    .lean();

  const articlesCount = await ArticleModel.countDocuments({});

  const totalPages = Math.ceil(articlesCount / 6);

  return (
    <div>
      <Navbar />
      <Breadcrumb route={"اخبار و مقالات"} />
      <main className={styles.container}>
        <div className={styles.articles}>
          {articles.map((article) => (
            <Article key={article._id} {...article} />
          ))}
        </div>
        <Pagination totalPages={totalPages} currentPage={+page} />
      </main>

      <Footer />
    </div>
  );
};

export default page;
