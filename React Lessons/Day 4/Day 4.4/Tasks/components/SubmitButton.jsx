function SubmitButton({ label = "Submit" }) {
  return (
    <button type="submit" className="submit-btn">
      {label}
    </button>
  );
}

export default SubmitButton;
