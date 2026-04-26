import ReactLogo from "../../assets/react.svg";
import { Button } from "../Button";
import cls from "./Header.module.css";

export function Header() {
	return (
		<header className={cls.header}>
			<p>
				<img src={ReactLogo} alt="React logo" />
				<span>React Cards</span>
			</p>

			<div className={cls.headerButtons}>
				<Button isDisabled={true}>Add</Button>
				<Button isActive={true}>Login</Button>
			</div>
		</header>
	);
}
