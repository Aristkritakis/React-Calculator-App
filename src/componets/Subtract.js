function Subtract({ inputRef, setResult }) {
  function handleSubtract(e) {
    e.preventDefault();
    setResult((prev) => prev - Number(inputRef.current.value));
  }

  return <button onClick={handleSubtract}>-</button>;
}

export default Subtract;
