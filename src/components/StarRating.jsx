function StarRating({ note }) {
  const totalStars = 5;

  return (
    <div>
      {Array.from({ length: totalStars }, (_, index) => (
        <span key={index}>
          {index < Math.round(note) ? "⭐" : "☆"}
        </span>
      ))}
    </div>
  );
}

export default StarRating;