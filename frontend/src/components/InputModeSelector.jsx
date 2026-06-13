function InputModeSelector({ mode, setMode }) {
  return (
    <div className="flex gap-4 justify-center mb-8">

      <button
        className={`btn ${
          mode === "technical"
            ? "btn-primary"
            : "btn-outline"
        }`}
        onClick={() => setMode("technical")}
      >
        Technical Parameters
      </button>

      <button
        className={`btn ${
          mode === "chat"
            ? "btn-primary"
            : "btn-outline"
        }`}
        onClick={() => setMode("chat")}
      >
        Describe Requirement
      </button>

    </div>
  );
}

export default InputModeSelector;