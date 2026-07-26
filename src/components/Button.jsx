function Button({ text }) {
  return (
    <button className="bg-yellow-600 hover:bg-yellow-700 duration-300 text-white px-8 py-3 rounded-lg font-semibold shadow-lg">
      {text}
    </button>
  );
}

export default Button;