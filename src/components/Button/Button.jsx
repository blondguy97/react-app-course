import cls from "./Button.module.css";

let isPrimary = false;

export function Button(props) {
  return (
    <button
      onClick={props.btnClick}
    >
      {props.children}
    </button>
  );
}
