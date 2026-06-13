import { useState } from "react";
import API from "../services/api";
import materialImages from "../utils/materialImages";
function TechnicalForm() {

  const [formData, setFormData] = useState({

    hardness: "",
    density: "",
    temperature: "",
    load: "",
    speed: ""

  });

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState(null);

  // =========================
  // HANDLE INPUT CHANGE
  // =========================

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });
  };

  // =========================
  // SUBMIT FORM
  // =========================

  const handleSubmit = async () => {

    try {

      setLoading(true);

      const response = await API.post(
        "/recommend",
        {

          hardness: Number(formData.hardness),

          density: Number(formData.density),

          temperature: Number(formData.temperature),

          load: Number(formData.load),

          speed: Number(formData.speed)

        }
      );

      setResult(response.data);

    } catch (error) {

      console.error(error);

      alert("Backend connection failed");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="card bg-base-100 shadow-xl p-6">

      <h2 className="text-2xl font-bold mb-4">

        Technical Parameter Input

      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <input
          type="number"
          name="hardness"
          placeholder="Hardness"
          className="input input-bordered w-full"
          onChange={handleChange}
        />

        <input
          type="number"
          name="density"
          placeholder="Density"
          className="input input-bordered w-full"
          onChange={handleChange}
        />

        <input
          type="number"
          name="temperature"
          placeholder="Temperature"
          className="input input-bordered w-full"
          onChange={handleChange}
        />

        <input
          type="number"
          name="load"
          placeholder="Load"
          className="input input-bordered w-full"
          onChange={handleChange}
        />

        <input
          type="number"
          name="speed"
          placeholder="Speed"
          className="input input-bordered w-full"
          onChange={handleChange}
        />

      </div>

      <button
        className="btn btn-primary mt-6"
        onClick={handleSubmit}
      >

        {loading
          ? "Analyzing..."
          : "Recommend Material"}

      </button>

      {/* RESULTS */}

      {result && (

        <div className="mt-6">

          <h3 className="text-xl font-bold mb-2">

            Predicted Properties

          </h3>

          <div className="bg-base-200 p-4 rounded-lg">

            <p>

              Wear Rate:
              {" "}
              {result.predicted_properties.WearRate}

            </p>

            <p>

              Friction Coefficient:
              {" "}
              {
                result.predicted_properties
                  .FrictionCoefficient
              }

            </p>

          </div>

          <h3 className="text-xl font-bold mt-6 mb-2">

            Recommended Materials

          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

  {
    result.recommended_materials.map(
      (material, index) => (

        <div
          key={index}
          className="card bg-base-200 shadow-md p-4 hover:shadow-xl transition-all duration-300"
        >
          <img src={materialImages[material.Material] || materialImages.Default} 
                  alt={material.Material}
                  className="
                    w-full
                    h-52
                    object-cover
                    rounded-xl
                    mb-4
                    shadow-lg
                  "
                />

          <h4 className="text-xl font-bold mb-2">
            {material.Material}
          </h4>

          <div className="space-y-2">

            <p>
              <span className="font-semibold">
                Similarity:
              </span>
              {" "}
              {material.SimilarityScore}%
            </p>

            <p>
              <span className="font-semibold">
                Wear Rate:
              </span>
              {" "}
              {material.WearRate}
            </p>

            <p>
              <span className="font-semibold">
                Friction:
              </span>
              {" "}
              {
                material.FrictionCoefficient
              }
            </p>
            <p className="mt-3 text-sm text-gray-400">

                {material.Explanation}

            </p>

          </div>

          {/* PROGRESS BAR */}

          <progress
            className="progress progress-primary w-full mt-4"
            value={material.SimilarityScore}
            max="100"
          />

        </div>
      )
    )
  }

        </div>

        </div>

      )}

    </div>
  );
}

export default TechnicalForm;