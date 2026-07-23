export default function Admin() {
  return (
    <div className="max-w-7xl mx-auto py-16 px-6">

      <h1 className="text-4xl font-bold text-blue-700 mb-10">
        Admin Dashboard
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-8">

        <h2 className="text-2xl font-semibold mb-6">
          Add Tour Package
        </h2>

        <form className="grid gap-5">

          <input
            placeholder="Title"
            className="border rounded-lg p-3"
          />

          <input
            placeholder="Duration"
            className="border rounded-lg p-3"
          />

          <input
            placeholder="Price"
            className="border rounded-lg p-3"
          />

          <input
            placeholder="Category"
            className="border rounded-lg p-3"
          />

          <textarea
            placeholder="Description"
            className="border rounded-lg p-3"
            rows="4"
          />

          <button
            className="bg-blue-700 text-white rounded-lg py-3 hover:bg-blue-800"
          >
            Add Package
          </button>

        </form>

      </div>

    </div>
  );
}