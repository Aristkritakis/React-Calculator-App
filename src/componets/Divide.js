function Divide({ inputRef, setResult }) {
  function handleDivide(e) {
    e.preventDefault();
    setResult((prev) => prev / Number(inputRef.current.value));
  }

  return <button onClick={handleDivide}>/</button>;
}

export default Divide;
