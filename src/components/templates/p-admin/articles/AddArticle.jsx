"use client";
import Spinner from "@/components/modules/spinner/Spinner";
import styles from "@/styles/p-admin/products.module.css";
import { showSwal } from "@/utils/helper";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import schema from "./articleSchema";

function AddArticle({ adminId }) {
  const router = useRouter();
  const [cover, setCover] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { isPublished: false },
  });

  const handleUpload = (e) => {
    setCover(e.target.files[0]);
  };

  const createArticle = async (data) => {
    const formData = new FormData();

    if (cover) {
      formData.append("cover", cover);
    }

    formData.append("title", data.title);
    formData.append("shortDesc", data.shortDesc);
    formData.append("longDesc", data.longDesc);
    formData.append("author", adminId);
    formData.append("category", data.category);
    formData.append("tags", data.tags);
    formData.append("readingTime", data.readingTime);
    formData.append("isPublished", data.isPublished);
    formData.append("slug", data.slug);

    setIsLoading(true);
    const res = await fetch(`/api/articles`, {
      method: "POST",
      body: formData,
    });

    const resData = await res.json();

    if (res.status === 201) {
      setIsLoading(false);
      showSwal(resData.message, "success", "خیلی هم عالی", () => {
        reset();
        setCover(null);
        router.refresh();
      });
    } else {
      setIsLoading(false);
      showSwal(resData.message, "error", "متاسفیم");
    }
  };

  return (
    <>
      <h1 className={styles.title}>
        <span>ایجاد مقاله </span>
      </h1>
      <div className={styles.container}>
        <form
          onSubmit={handleSubmit(createArticle)}
          className={styles.add_product}
        >
          <div>
            <input
              type="text"
              disabled={isLoading}
              placeholder="عنوان مقاله را وارد کنید ..."
              {...register("title")}
            />
            {errors.title && (
              <p className={styles.empty_msg}>{errors.title.message}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              disabled={isLoading}
              placeholder="اسلاگ مقاله را وارد کنید ..."
              {...register("slug")}
            />
            {errors.title && (
              <p className={styles.empty_msg}>{errors.slug.message}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              disabled={isLoading}
              placeholder="توضیحات کوتاه مقاله را وارد کنید ..."
              {...register("shortDesc")}
            />
            {errors.shortDesc && (
              <p className={styles.empty_msg}>{errors.shortDesc.message}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              disabled={isLoading}
              placeholder="توضیحات کامل مقاله را وارد کنید ..."
              {...register("longDesc")}
            />
            {errors.longDesc && (
              <p className={styles.empty_msg}>{errors.longDesc.message}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              disabled={isLoading}
              placeholder="دسته بندی مقاله را وارد کنید ..."
              {...register("category")}
            />
            {errors.category && (
              <p className={styles.empty_msg}>{errors.category.message}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              disabled={isLoading}
              placeholder="تگ های مقاله را وارد کنید ..."
              {...register("tags")}
            />
            {errors.tags && (
              <p className={styles.empty_msg}>{errors.tags.message}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              disabled={isLoading}
              placeholder="زمان مطالعه (دقیقه) را وارد کنید ..."
              {...register("readingTime")}
            />
            {errors.readingTime && (
              <p className={styles.empty_msg}>{errors.readingTime.message}</p>
            )}
          </div>

          <div>
            <input multiple type="file" onChange={(e) => handleUpload(e)} />
          </div>

          <div className={styles.status_group}>
            <label
              className={`${styles.status_card} ${
                watch("isPublished") === true ? styles.active : ""
              }`}
            >
              <input
                type="radio"
                value="published"
                checked={watch("isPublished") === true}
                onChange={() =>
                  setValue("isPublished", true, { shouldValidate: true })
                }
                className={styles.hidden_input}
              />
              <span className={styles.status_title}>انتشار</span>
              <span className={styles.status_desc}>
                مقاله بلافاصله در سایت نمایش داده می‌شود
              </span>
            </label>

            <label
              className={`${styles.status_card} ${
                watch("isPublished") === false ? styles.active : ""
              }`}
            >
              <input
                type="radio"
                value="draft"
                checked={watch("isPublished") === false}
                onChange={() =>
                  setValue("isPublished", false, { shouldValidate: true })
                }
                className={styles.hidden_input}
              />
              <span className={styles.status_title}>پیش‌نویس</span>
              <span className={styles.status_desc}>
                فقط ذخیره می‌شود و تا زمان انتشار نمایش داده نمی‌شود
              </span>
            </label>

            {errors.isPublished && (
              <p className={styles.empty_msg}>{errors.isPublished.message}</p>
            )}
          </div>
          <div></div>

          <button
            type="submit"
            disabled={isLoading}
            className={styles.create_btn}
          >
            {isLoading ? <Spinner /> : "ایجاد مقاله"}
          </button>
        </form>
      </div>
    </>
  );
}

export default AddArticle;
