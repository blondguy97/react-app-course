import { useNavigate } from "react-router-dom";
import ReactLogo from "../../assets/react.svg";
import { Button } from "../Button";
import cls from "./Header.module.css";

export function Header() {
	const navigate = useNavigate();

	return (
		<header className={cls.header}>
			<p
				onClick={function () {
					navigate("/");
				}}
			>
				<img src={ReactLogo} alt="React logo" />
				<span>React Cards</span>
			</p>

			<div className={cls.headerButtons}>
				<Button
					onClick={function () {
						navigate("/addquestion");
					}}
				>
					Add
				</Button>

				<Button isActive={true}>Login</Button>
			</div>
		</header>
	);
}
