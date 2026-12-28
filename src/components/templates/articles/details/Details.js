import Link from "next/link";
import {
  FaAngleLeft,
  FaAngleRight,
  FaFacebookF,
  FaLinkedinIn,
  FaPinterest,
  FaTelegram,
  FaTwitter,
} from "react-icons/fa";
import { IoGridOutline } from "react-icons/io5";
import styles from "./details.module.css";

import React from "react";
import Image from "next/image";
import connectToDB from "@/configs/db";
import Article from "@/models/Article";

async function Details({ article }) {
  await connectToDB();
  const day = new Date(article?.createdAt).toLocaleDateString("fa-IR", {
    day: "numeric",
  });

  const month = new Date(article?.createdAt).toLocaleDateString("fa-IR", {
    month: "long",
  });

  const articles = await Article.find({});
  const mainArticleIndex = articles.findIndex(
    (a) => a._id.toString() === article._id.toString(),
  );

  const nextArticle =
    mainArticleIndex >= articles.length - 1
      ? articles[0]
      : articles[mainArticleIndex + 1];

  const prevArticle =
    mainArticleIndex <= 0
      ? articles[articles.length - 1]
      : articles[mainArticleIndex - 1];

  return (
    <>
      <p className={styles.tag}>{article?.category}</p>
      <p className={styles.title}>{article.title}</p>
      <div className={styles.author}>
        <p>نویسنده</p>
        <Image
          src="/uploads/user.png"
          alt=""
          width={1920}
          height={1080}
          className={styles.avatar}
        />
        <p>{article?.author?.name}</p>
      </div>

      <div className={styles.main_img}>
        <div class={styles.date}>
          <span>{day}</span>
          <span>{month}</span>
        </div>
        <Image
          src={article.cover}
          alt="article1"
          width={1920}
          height={1080}
          className={styles.mainImageArticle}
        />
      </div>
      <section className={styles.sectionParagraph}>{article.longDesc}</section>

      <div className={styles.contents}>
        <div className={styles.icons}>
          <Link href={"/"}>
            <FaTelegram />
          </Link>
          <Link href={"/"}>
            <FaLinkedinIn />
          </Link>
          <Link href={"/"}>
            <FaPinterest />
          </Link>
          <Link href={"/"}>
            <FaTwitter />
          </Link>
          <Link href={"/"}>
            <FaFacebookF />
          </Link>
        </div>
        <div className={styles.more_articles}>
          <div className={styles.prev_article}>
            <Link href={`/blog/${prevArticle.slug}`} className={styles.icon}>
              <FaAngleLeft />
            </Link>
            <div>
              <p>قدیمی تر</p>
              <Link href={`/blog/${prevArticle.slug}`}>
                {prevArticle.title}
              </Link>
            </div>
          </div>
          <Link className={styles.link} href={"/articles"}>
            <IoGridOutline />
          </Link>

          <div className={styles.next_article}>
            <Link href={`/blog/${nextArticle.slug}`} className={styles.icon}>
              <FaAngleRight />
            </Link>
            <div>
              <p>جدید تر</p>
              <Link href={`/blog/${nextArticle.slug}`}>
                {nextArticle.title}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Details;
