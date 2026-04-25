import cls from "./Button.module.css";

let isPrimary = false;

export function Button(props) {
  return (
    <button
      className={isPrimary ? cls.primary : cls.btn}
      onClick={props.btnClick}
    >
      {props.children}
    </button>
  );
}
