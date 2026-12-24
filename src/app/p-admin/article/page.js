import React from "react";
import Layout from "@/components/layouts/AdminPanelLayout";
import Table from "@/components/templates/cart/Table";
import { authUser } from "@/utils/serverHelper";
import AddArticle from "@/components/templates/p-admin/articles/AddArticle";
import ArticleTable from "@/components/templates/p-admin/articles/Table";
import Article from "@/models/Article";

async function page() {
  const admin = await authUser();

  const articles = await Article.find()
    .populate("author", "name")
    .sort({ createdAt: -1 })
    .lean();

  return (
    <Layout>
      <AddArticle adminId={admin?._id?.toString()} />
      <ArticleTable
        articles={JSON.parse(JSON.stringify(articles))}
        title="لیست مقالات"
      />
    </Layout>
  );
}

export default page;
