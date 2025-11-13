export default function MemeCard({ meme }) {
  return (
    <div className="bg-white rounded-xl border border-gray-300 shadow-sm hover:shadow-md transition duration-200 cursor-pointer overflow-hidden">
      <img
        src={meme.url}
        alt={meme.name}
        className="w-full h-56 object-cover"
      />
      <div className="p-3">
        <h3 className="text-md font-semibold text-gray-800">{meme.name}</h3>
      </div>
    </div>
  );
}
