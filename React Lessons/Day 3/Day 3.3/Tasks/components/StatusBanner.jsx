function StatusBanner({ loading, error }) {
  if (loading) {
    return (
      <div className="banner banner-loading" role="status">
        Loading courses... Please wait.
      </div>
    );
  }

  if (error) {
    return (
      <div className="banner banner-error" role="alert">
        Error: {error}
      </div>
    );
  }

  return null;
}

export default StatusBanner;
