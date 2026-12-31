const Part = ({ partdata }) => {
  return (
    <div className="bg-gray-50 p-6 text-center">
      <img
        src={partdata.image}
        width={200}
        height={200}
        className="object-cover block mx-auto"
        alt={partdata.part}
      />
      <span className="block font-medium">{partdata.part}</span>
    </div>
  );
};

export default Part;
