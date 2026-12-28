import * as yup from "yup";

const schema = yup.object({
  title: yup
    .string()
    .required("عنوان مقاله الزامی است")
    .min(3, "عنوان باید حداقل ۳ کاراکتر باشد"),
  slug: yup
    .string()
    .required("اسلاگ مقاله الزامی است")
    .min(3, "اسلاگ باید حداقل ۳ کاراکتر باشد"),
  shortDesc: yup
    .string()
    .required("توضیحات کوتاه الزامی است")
    .min(10, "توضیحات کوتاه باید حداقل ۱۰ کاراکتر باشد"),
  longDesc: yup
    .string()
    .required("توضیحات کامل الزامی است")
    .min(50, "توضیحات کامل باید حداقل ۵۰ کاراکتر باشد"),
  category: yup.string().required("دسته بندی الزامی است"),
  tags: yup.string().required("تگ ها الزامی است"),
  readingTime: yup
    .number()
    .typeError("زمان مطالعه باید عدد باشد")
    .required("زمان مطالعه الزامی است")
    .min(1, "زمان مطالعه باید حداقل ۱ دقیقه باشد"),
  isPublished: yup.boolean().required().default(false),
});

export default schema;
