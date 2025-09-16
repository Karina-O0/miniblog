"use client";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import styles from "./post.module.css";

type Post = {
  id: number;
  images: string[];
  description: string;
  date: string;
};

const MyPostsPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("posts") || "[]");
    setPosts(savedPosts);
  }, []);

  const handleDelete = (id: number) => {
    const updatedPosts = posts.filter(post => post.id !== id);
    setPosts(updatedPosts);
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
    toast.success("Пост видалено!");
  };

  return (
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <div className={styles.navRight}>
          <Link href="/create-post" className={styles.secondaryLink}>Створити пост</Link>
          <Link href="/my-post" className={styles.primaryLink}>Мої пости</Link>
        </div>
      </nav>

      <div className={styles.postsWrapper}>
        {posts.length === 0 ? (
          <p className={styles.noPosts}>У вас ще немає постів.</p>
        ) : (
          posts.map(post => (
            <div key={post.id} className={styles.postCard}>
              <Carousel>
                <CarouselContent>
                  {post.images.map((img, idx) => (
                    <CarouselItem key={idx} className={styles.carouselItem}>
                      <Image src={img} alt={`post ${idx}`} width={800} height={600} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {post.images.length > 1 && (
                  <>
                    <CarouselPrevious />
                    <CarouselNext />
                  </>
                )}
              </Carousel>

              <p className={styles.postDescription}>{post.description}</p>
              <span className={styles.postDate}>{post.date}</span>

              <Button onClick={() => handleDelete(post.id)}>Видалити пост</Button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyPostsPage;
