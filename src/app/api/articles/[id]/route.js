import { NextResponse } from "next/server";
import connectToDB from "@/configs/db";
import Article from "@/models/Article";
import { unlink } from "fs/promises";
import path from "path";

// تغییر وضعیت انتشار
export async function PUT(req, { params }) {
  try {
    await connectToDB();
    const { id } = params;
    const body = await req.json();

    const article = await Article.findByIdAndUpdate(
      id,
      { isPublished: body.isPublished },
      { new: true },
    );

    if (!article) {
      return NextResponse.json({ message: "مقاله پیدا نشد" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "وضعیت مقاله تغییر کرد", article },
      { status: 200 },
    );
  } catch (err) {
    console.error("PUT /api/articles/[id] error:", err);
    return NextResponse.json(
      { message: "خطا در تغییر وضعیت" },
      { status: 500 },
    );
  }
}

// حذف مقاله
export async function DELETE(req, { params }) {
  try {
    await connectToDB();
    const { id } = params;

    const article = await Article.findByIdAndDelete(id);

    if (!article) {
      return NextResponse.json({ message: "مقاله پیدا نشد" }, { status: 404 });
    }

    // حذف فایل کاور از سرور
    if (article.cover) {
      const coverPath = path.join(process.cwd(), "public", article.cover);
      try {
        await unlink(coverPath);
      } catch (_) {
        // اگه فایل وجود نداشت، خطا نده
      }
    }

    return NextResponse.json(
      { message: "مقاله با موفقیت حذف شد" },
      { status: 200 },
    );
  } catch (err) {
    console.error("DELETE /api/articles/[id] error:", err);
    return NextResponse.json({ message: "خطا در حذف مقاله" }, { status: 500 });
  }
}
