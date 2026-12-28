import mongoose from "mongoose";
import "@/models/User";
const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "عنوان مقاله الزامی است"],
      trim: true,
      minlength: [3, "عنوان باید حداقل ۳ کاراکتر باشد"],
    },
    slug: {
      type: String,
      required: [true, "اسلاگ مقاله الزامی است"],
      trim: true,
      minlength: [3, "اسلاگ باید حداقل ۳ کاراکتر باشد"],
    },
    shortDesc: {
      type: String,
      required: [true, "توضیحات کوتاه الزامی است"],
      trim: true,
      minlength: [10, "توضیحات کوتاه باید حداقل ۱۰ کاراکتر باشد"],
    },
    longDesc: {
      type: String,
      required: [true, "توضیحات کامل الزامی است"],
      trim: true,
      minlength: [50, "توضیحات کامل باید حداقل ۵۰ کاراکتر باشد"],
    },
    author: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: [true, "نویسنده الزامی است"],
    },
    category: {
      type: String,
      required: [true, "دسته بندی الزامی است"],
      trim: true,
    },
    tags: {
      type: [String],
      required: [true, "تگ ها الزامی است"],
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: "حداقل یک تگ باید وارد شود",
      },
    },
    readingTime: {
      type: Number,
      required: [true, "زمان مطالعه الزامی است"],
      min: [1, "زمان مطالعه باید حداقل ۱ دقیقه باشد"],
    },
    cover: {
      type: String,
      required: [true, "تصویر کاور الزامی است"],
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

const Article =
  mongoose.models.Article || mongoose.model("Article", articleSchema);

export default Article;
