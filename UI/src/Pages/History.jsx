import { useEffect, useState } from "react";
import api from "../Services/api";

const History = () => {

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {

    try {

      const response = await api.get("/history");

      setImages(response.data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  const deleteImage = async (id) => {

    try {

      await api.delete(`/history/${id}`);

      fetchHistory();

    } catch (error) {

      console.error(error);

    }

  };

  useEffect(() => {

    fetchHistory();

  }, []);

  if (loading) {

    return (

      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">

        Loading...

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold mb-8">
          Generation History
        </h1>

        {images.length === 0 ? (

          <div className="text-center text-slate-400 mt-20">
           <div className="text-center py-20">

  <div className="text-7xl mb-4">
    🎨
  </div>

  <h2 className="text-2xl font-bold mb-2">
    No Images Yet
  </h2>

  <p className="text-slate-400">
    Generate your first AI masterpiece.
  </p>

</div>
          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {images.map((item) => (

              <div
                key={item.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg"
              >

                <img
                  src={item.image_path}
                  alt={item.prompt}
                  className="w-full h-64 object-cover"
                />

                <div className="p-5">

                  <p className="text-slate-300 mb-3">
                    {item.prompt}
                  </p>

                  <p className="text-sm text-slate-500 mb-4">
                    {new Date(
                      item.created_at
                    ).toLocaleString()}
                  </p>

                  <div className="flex gap-3">

                    <a
                      href={item.image_path}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 text-center bg-blue-600 hover:bg-blue-700 py-2 rounded-lg"
                    >
                      View
                    </a>

                    <button
                      onClick={() =>
                        deleteImage(item.id)
                      }
                      className="flex-1 bg-red-600 hover:bg-red-700 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

};

export default History;