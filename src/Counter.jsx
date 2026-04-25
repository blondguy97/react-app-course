import { useState } from "react";
import { Button } from "./components/Button/Button";

export function Counter() {
  const [count, setCount] = useState(0);

  const buttonStyle = {
    backgroundColor: "orange",
    cursor: "pointer",
    border: "none",
    width: "200px",
    height: "40px",
  };

  function setCounterHandler() {
    setCount(count + 1);
  }

  return <Button btnClick={setCounterHandler}>Count is {count}</Button>;
}
