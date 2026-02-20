function Add({ inputRef, setResult }) {
  function handleAdd(e) {
    e.preventDefault();
    setResult((prev) => prev + Number(inputRef.current.value));
  }

  return <button onClick={handleAdd}>+</button>;
}

export default Add;
