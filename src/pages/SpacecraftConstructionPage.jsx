import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSpaceTravel } from "../context/SpaceTravelContext.jsx";

function SpacecraftConstructionPage() {
  const navigate = useNavigate();
  const { createSpacecraft } = useSpaceTravel();

  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    if (!name.trim() || !capacity || !description.trim()) {
      setFormError("Name, capacity and description are required.");
      return;
    }

    if (Number(capacity) <= 0) {
      setFormError("Capacity must be a positive number.");
      return;
    }

    try {
      await createSpacecraft({ name, capacity, description });
      navigate("/spacecrafts");
    } catch (error) {
      // global error is already handled in context
      console.error(error);
    }
  };

  return (
    <section>
      <button type="button" onClick={() => navigate(-1)}>
        &larr; Back
      </button>

      <h2>Construct new spacecraft</h2>
      <p>Fill in the details below to build a new evacuation vessel.</p>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "480px",
          display: "grid",
          gap: "0.75rem",
          marginTop: "1rem"
        }}
      >
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

        <label>
          Capacity
          <input
            type="number"
            value={capacity}
            onChange={(event) => setCapacity(event.target.value)}
          />
        </label>

        <label>
          Description
          <textarea
            rows="4"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>

        {formError && (
          <p style={{ color: "#fecaca", fontSize: "0.9rem" }}>{formError}</p>
        )}

        <button type="submit">Build spacecraft</button>
      </form>
    </section>
  );
}

export default SpacecraftConstructionPage;
