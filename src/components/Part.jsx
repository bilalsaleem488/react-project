const Part = ({ partdata }) => {
  return (
    <div className="bg-gray-50 p-6 text-center">
      <img
        src={partdata.image}
        width={250}
        height={250}
        className="object-cover"
      />
      <span className="block font-medium">{partdata.part}</span>
    </div>
  );
};

export default Part;
