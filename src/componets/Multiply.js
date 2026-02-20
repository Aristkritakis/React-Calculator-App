function Multiply({ inputRef, setResult }) {
  function handleMultiply(e) {
    e.preventDefault();
    setResult((prev) => prev * Number(inputRef.current.value));
  }

  return <button onClick={handleMultiply}>x</button>;
}

export default Multiply;
