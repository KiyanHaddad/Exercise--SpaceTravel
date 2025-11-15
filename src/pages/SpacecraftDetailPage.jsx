import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSpaceTravel } from "../context/SpaceTravelContext.jsx";

function SpacecraftDetailPage() {
  const { spacecraftId } = useParams();
  const { fetchSpacecraftById, planets } = useSpaceTravel();
  const [spacecraft, setSpacecraft] = useState(null);
  const [localError, setLocalError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        const data = await fetchSpacecraftById(spacecraftId);
        if (isMounted) setSpacecraft(data);
      } catch (error) {
        if (isMounted) {
          setLocalError(error.message || "Failed to load spacecraft.");
        }
      }
    };

    load();

    return () => {
      isMounted = false;
    };
  }, [spacecraftId, fetchSpacecraftById]);

  const currentPlanet = planets.find(
    (p) => p.id === spacecraft?.currentLocation
  );

  return (
    <section>
      <Link to="/spacecrafts">&larr; Back to spacecrafts</Link>

      {localError && <p style={{ color: "#fecaca" }}>{localError}</p>}

      {!spacecraft && !localError && <p>Loading spacecraft details…</p>}

      {spacecraft && (
        <>
          <h2>{spacecraft.name}</h2>
          <p>{spacecraft.description}</p>
          <p>
            Capacity: <strong>{spacecraft.capacity.toLocaleString()}</strong>
          </p>
          <p>
            Current location:{" "}
            <strong>{currentPlanet ? currentPlanet.name : "Unknown"}</strong>
          </p>
        </>
      )}
    </section>
  );
}

export default SpacecraftDetailPage;
