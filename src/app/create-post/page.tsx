"use client";
import { toast } from "sonner";
import Link from "next/link";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import styles from "./create.module.css";

const PostPage = () => {
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleCreatePost = () => {
    if (!description || !image) {
      toast.error("Заповніть опис і додайте фото");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.src = reader.result as string;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxWidth = 800;
        const scale = Math.min(maxWidth / img.width, 1);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;

        const ctx = canvas.getContext("2d");
        if (ctx) ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const resizedDataUrl = canvas.toDataURL("image/jpeg", 0.7);
        const existingPosts = JSON.parse(localStorage.getItem("posts") || "[]");

        const newPost = {
          id: Date.now(),
          description,
          date: new Date().toLocaleDateString("uk-UA"),
          images: [resizedDataUrl],
        };

        localStorage.setItem(
          "posts",
          JSON.stringify([newPost, ...existingPosts])
        );
        toast.success("Пост створено!");
        setDescription("");
        setImage(null);
      };
    };
    reader.readAsDataURL(image);
  };
  return (
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <div className={styles.navRight}>
          <Link href="/create-post" className={styles.primaryLink}>
            Створити пост
          </Link>
          <Link href="/my-post" className={styles.secondaryLink}>
            Мої пости
          </Link>
        </div>
      </nav>

      <div className={styles.formWrapper}>
        <h1 className={styles.title}>Створіть новий пост</h1>

        <div className={styles.formGroup}>
          <Label htmlFor="photo">Додайте фото</Label>
          <Input
            id="photo"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="Preview"
              className={styles.previewImg}
            />
          )}
        </div>

        <div className={styles.formGroup}>
          <Label htmlFor="message">Додайте опис</Label>
          <Textarea
            id="message"
            placeholder="Введіть ваш опис тут..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <Button onClick={handleCreatePost}>Створити пост</Button>
      </div>
    </div>
  );
};

export default PostPage;
