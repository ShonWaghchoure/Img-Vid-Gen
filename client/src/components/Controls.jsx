export default function Controls({ prompt, setPrompt, duration, setDuration }) {
  return (
    <div className="mt-4 w-full max-w-md space-y-3">
      <textarea
        placeholder="Describe motion (cinematic pan, slow zoom, etc.)"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="w-full p-2 rounded bg-gray-900 border border-gray-700"
      />

      <select
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        className="w-full p-2 rounded bg-gray-900 border border-gray-700"
      >
        <option value="short">Short (3s)</option>
        <option value="long">Long (5s)</option>
      </select>
    </div>
  );
}

