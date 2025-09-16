"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import styles from "./home.module.css";

type User = {
  email: string;
  password: string;
};

const HomePage = () => {
  const router = useRouter();
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u: User) => u.email === loginEmail && u.password === loginPassword
    );

    if (user) {
      toast.success("Вхід успішний!");
      router.push("/my-post");
    } else {
      toast.error("Невірний email або пароль");
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regEmail || !regPassword) {
      toast.error("Заповніть всі поля");
      return;
    }

    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = users.find((u: User) => u.email === regEmail);

    if (exists) {
      toast.error("Користувач з таким email вже існує");
      return;
    }

    users.push({ email: regEmail, password: regPassword });
    localStorage.setItem("users", JSON.stringify(users));
    toast.success("Реєстрація успішна! Тепер можете увійти.");

    setRegEmail("");
    setRegPassword("");
    setActiveTab("login");
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h1 className={styles.cardTitle}>Міні-блог</h1>
          <p className={styles.cardDescription}>
            Увійдіть або створіть новий акаунт
          </p>
        </div>

        
        <div className={styles.tabsList}>
          <button
            className={`${styles.tabsTrigger} ${
              activeTab === "login" ? styles.tabsTriggerActive : ""
            }`}
            onClick={() => setActiveTab("login")}
          >
            Вхід
          </button>
          <button
            className={`${styles.tabsTrigger} ${
              activeTab === "register" ? styles.tabsTriggerActive : ""
            }`}
            onClick={() => setActiveTab("register")}
          >
            Реєстрація
          </button>
        </div>

        
        {activeTab === "login" && (
          <form onSubmit={handleLogin} className={styles.form}>
            <div className={styles.formGroup}>
              <label className={styles.formGroupLabel} htmlFor="email">
                Email
              </label>
              <input
                className={styles.formGroupInput}
                id="email"
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formGroupLabel} htmlFor="password">
                Пароль
              </label>
              <input
                className={styles.formGroupInput}
                id="password"
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </div>
            <button type="submit" className={styles.button}>
              Увійти
            </button>
          </form>
        )}

      
        {activeTab === "register" && (
          <form onSubmit={handleRegister} className={styles.form}>
            <div className={styles.formGroup}>
              <label className={styles.formGroupLabel} htmlFor="reg-email">
                Email
              </label>
              <input
                className={styles.formGroupInput}
                id="reg-email"
                type="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formGroupLabel} htmlFor="reg-password">
                Пароль
              </label>
              <input
                className={styles.formGroupInput}
                id="reg-password"
                type="password"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
              />
            </div>
            <button type="submit" className={styles.button}>
              Зареєструватися
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default HomePage;
