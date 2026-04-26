import { Outlet } from "react-router-dom";
import cls from "./MainLayout.module.css";

export function MainLayout() {
    return (
        <div className={cls.mainLayout}>
            <header>header</header>
            <div className={cls.mainWrapper}>
                <main className={cls.main}>
                    <Outlet/>
                </main>
                <footer className={cls.footer}>
                    React Question Cards Application | {new Date().getFullYear()} <br />
                    By Yakov Avramov
                </footer>
            </div>
        </div>
    );
}
