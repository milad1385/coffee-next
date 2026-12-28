"use client";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import styles from "./../comments/table.module.css";
import { showSwal } from "@/utils/helper";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ArticleTable({ articles, title }) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState(null);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const togglePublish = async (article) => {
    setLoadingId(article._id);
    try {
      const res = await fetch(`/api/articles/${article._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: !article.isPublished }),
      });

      if (res.ok) {
        showSwal(
          article.isPublished ? "مقاله به پیش‌نویس منتقل شد" : "مقاله منتشر شد",
          "success",
          "انجام شد",
          () => router.refresh(),
        );
      } else {
        showSwal("خطا در تغییر وضعیت", "error", "متاسفیم");
      }
    } catch (err) {
      showSwal("خطا در ارتباط با سرور", "error", "متاسفیم");
    } finally {
      setLoadingId(null);
    }
  };

  const removeArticle = async (id) => {
    swal({
      title: "آیا از حذف مقاله اطمینان دارید ؟",
      icon: "warning",
      buttons: ["خیر", "بله"],
    }).then(async (result) => {
      if (result) {
        try {
          const res = await fetch(`/api/articles/${id}`, {
            method: "DELETE",
          });

          if (res.ok) {
            showSwal("مقاله با موفقیت حذف شد", "success", "خیلی هم عالی", () =>
              router.refresh(),
            );
          } else {
            showSwal("خطا در حذف مقاله", "error", "متاسفیم");
          }
        } catch (err) {
          showSwal("خطا در ارتباط با سرور", "error", "متاسفیم");
        }
      }
    });
  };

  return (
    <div className={styles.main_container}>
      <div>
        <h1 className={styles.title}>
          <span>{title}</span>
        </h1>
      </div>
      <div className={styles.table_container}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>شناسه</th>
              <th>عنوان</th>
              <th>نویسنده</th>
              <th>دسته‌بندی</th>
              <th>زمان مطالعه</th>
              <th>تاریخ ایجاد</th>
              <th>جزییات</th>
              <th>حذف</th>
              <th>وضعیت</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article, index) => (
              <tr key={article._id}>
                <td>{(index + 1).toLocaleString("fa")}</td>
                <td>{article.title}</td>
                <td>{article.author.name}</td>
                <td>{article.category}</td>
                <td>{article.readingTime.toLocaleString("fa")} دقیقه</td>
                <td>{formatDate(article.createdAt)}</td>
                <td>
                  <Link
                    href={`/blog/${article.slug}`}
                    className={styles.edit_btn}
                  >
                    مشاهده
                  </Link>
                </td>
                <td>
                  <button
                    type="button"
                    className={styles.delete_btn}
                    onClick={() => removeArticle(article._id)}
                  >
                    حذف
                  </button>
                </td>
                <td>
                  <button
                    type="button"
                    className={
                      article.isPublished
                        ? styles.publish_btn
                        : styles.draft_btn
                    }
                    onClick={() => togglePublish(article)}
                    disabled={loadingId === article._id}
                    title={article.isPublished ? "منتشر شده" : "پیش‌نویس"}
                  >
                    {article.isPublished ? (
                      <>
                        <FaEye /> منتشر شده
                      </>
                    ) : (
                      <>
                        <FaEyeSlash /> پیش‌نویس
                      </>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {articles.length === 0 && (
          <p className={styles.empty_msg}>هنوز مقاله‌ای ثبت نشده است</p>
        )}
      </div>
    </div>
  );
}
