function Loader({ message = "Loading..." }) {
  return (
    <div className="state-box" role="status">
      {message}
    </div>
  );
}

export default Loader;
