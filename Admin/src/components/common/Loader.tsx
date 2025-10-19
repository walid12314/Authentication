const Spinner3 = ({ size = 48, className = "" }) => {
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      style={{ minHeight: size }}
    >
      <div
        className={`inline-block h-${size / 12} w-${size / 12} animate-spin rounded-full border-4 border-solid border-blue-500 border-t-transparent`}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderWidth: `${size / 12}px`,
        }}
        role="status"
      ></div>
    </div>
  );
};

export default Spinner3;
