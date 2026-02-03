function ElderSuggestions({ suggestions }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Gentle suggestions
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        Small, optional ideas to help you feel good today.
      </p>
      <ul className="list-disc list-inside text-gray-700 space-y-2">
        {suggestions.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ElderSuggestions;
