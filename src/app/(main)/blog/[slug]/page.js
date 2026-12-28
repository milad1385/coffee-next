import Breadcrumb from "@/components/modules/breadcrumb/Breadcrumb";
import Footer from "@/components/modules/footer/Footer";
import Navbar from "@/components/modules/navbar/Navbar";
import Comment from "@/components/templates/articles/comment/Comment";
import Details from "@/components/templates/articles/details/Details";
import connectToDB from "@/configs/db";
import Article from "@/models/Article";
import styles from "@/styles/article.module.css";
import { notFound } from "next/navigation";

import React from "react";

async function page({ params }) {
  const slug = params.slug;
  await connectToDB();
  const article = await Article.findOne({ slug })
    .populate("author", "name")
    .lean();

  if (!article) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <Breadcrumb route={article.title} />
      <div className={styles.container}>
        <Details article={JSON.parse(JSON.stringify(article))} />
        <Comment />
      </div>

      <Footer />
    </>
  );
}

export default page;
