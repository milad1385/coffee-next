import { NextResponse } from "next/server";

import { writeFile, mkdir } from "fs/promises";
import path from "path";
import connectToDB from "@/configs/db";
import Article from "@/models/Article";

export async function POST(req) {
  try {
    await connectToDB();

    const formData = await req.formData();

    const title = formData.get("title");
    const shortDesc = formData.get("shortDesc");
    const longDesc = formData.get("longDesc");
    const author = formData.get("author");
    const category = formData.get("category");
    const tagsRaw = formData.get("tags");
    const readingTime = formData.get("readingTime");
    const isPublished = formData.get("isPublished");
    const slug = formData.get("slug");
    const coverFile = formData.get("cover");

    // اعتبارسنجی فیلدهای ضروری
    if (
      !title ||
      !shortDesc ||
      !longDesc ||
      !author ||
      !category ||
      !tagsRaw ||
      !readingTime
    ) {
      return NextResponse.json(
        { message: "لطفا همه فیلدهای ضروری را پر کنید" },
        { status: 400 },
      );
    }

    if (!coverFile || typeof coverFile === "string") {
      return NextResponse.json(
        { message: "تصویر کاور مقاله الزامی است" },
        { status: 400 },
      );
    }

    const tags = tagsRaw
      .split(/[,،]/)
      .map((t) => t.trim())
      .filter(Boolean);

    if (tags.length === 0) {
      return NextResponse.json(
        { message: "حداقل یک تگ باید وارد شود" },
        { status: 400 },
      );
    }

    const published = isPublished === "true" || isPublished === "on";

    const isExistArticle = await Article.findOne({ slug });

    if (isExistArticle) {
      console.log("has has has !!!");

      return NextResponse.json(
        { message: "مقاله ای با این اسلاگ وجود دارد" },
        { status: 400 },
      );
    }

    // ذخیره تصویر کاور
    const buffer = Buffer.from(await coverFile.arrayBuffer());
    const ext = path.extname(coverFile.name);
    const fileName = `${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}${ext}`;

    const uploadDir = path.join(process.cwd(), "public", "articles");
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, fileName), buffer);

    const coverPath = `/articles/${fileName}`;

    // ایجاد مقاله
    const article = await Article.create({
      title,
      shortDesc,
      longDesc,
      author,
      category,
      tags,
      readingTime: Number(readingTime),
      isPublished: published,
      cover: coverPath,
      slug,
    });

    return NextResponse.json(
      { message: "مقاله با موفقیت ساخته شد", article },
      { status: 201 },
    );
  } catch (err) {
    console.error("POST /api/articles error:", err);

    if (err.name === "ValidationError") {
      return NextResponse.json({ message: err.message }, { status: 400 });
    }

    return NextResponse.json(
      { message: "خطا در سرور، لطفا دوباره تلاش کنید" },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    await connectToDB();
    const articles = await Article.find().sort({ createdAt: -1 }).lean();

    return NextResponse.json(
      { articles, message: "لیست مقالات دریافت شد" },
      { status: 200 },
    );
  } catch (err) {
    console.error("GET /api/articles error:", err);
    return NextResponse.json(
      { message: "خطا در دریافت مقالات" },
      { status: 500 },
    );
  }
}
