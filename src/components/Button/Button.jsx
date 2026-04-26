import cls from "./Button.module.css";

export function Button(props) {
	return (
		<button
			disabled={props.isDisabled}
			className={`${cls.btn} 
    		${props.isActive ? cls.active : ""}`}
			onClick={props.onClick}
		>
			{props.children}
		</button>
	);
}
