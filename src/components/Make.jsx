const Make = ({ makedata }) => {
  return (
    <div className="bg-gray-50 p-6 text-center">
      <img
        src={makedata.image}
        width={105}
        height={105}
        className="object-cover block mx-auto"
        alt={makedata.make}
      />
      <span className="block font-medium">{makedata.make}</span>
    </div>
  );
};

export default Make;
