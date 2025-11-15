import React from "react";
import { useSpaceTravel } from "../context/SpaceTravelContext.jsx";

function PlanetsPage() {
  const { planets, spacecrafts, dispatchSpacecraft } = useSpaceTravel();

  const handleDispatch = async (spacecraftId, currentPlanetId, event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const targetId = Number(formData.get("targetPlanetId"));

    if (!targetId) return;
    if (targetId === currentPlanetId) {
      alert("Destination must be different from current location.");
      return;
    }

    try {
      await dispatchSpacecraft(spacecraftId, targetId);
      event.currentTarget.reset();
    } catch (error) {
      // global error already handled
      console.error(error);
    }
  };

  return (
    <section>
      <h2>Planets</h2>
      <p>Planetary populations and stationed spacecraft.</p>

      <div style={{ display: "grid", gap: "1rem", marginTop: "1rem" }}>
        {planets.map((planet) => {
          const stationed = spacecrafts.filter(
            (s) => s.currentLocation === planet.id
          );

          return (
            <article
              key={planet.id}
              style={{
                border: "1px solid #1f2937",
                borderRadius: "0.5rem",
                padding: "0.75rem 1rem"
              }}
            >
              <header
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.5rem"
                }}
              >
                <h3 style={{ margin: 0 }}>{planet.name}</h3>
                <p style={{ margin: 0, fontSize: "0.9rem" }}>
                  Population:{" "}
                  <strong>{planet.currentPopulation.toLocaleString()}</strong>
                </p>
              </header>

              <h4 style={{ margin: "0 0 0.5rem" }}>Stationed spacecraft</h4>

              {stationed.length === 0 ? (
                <p style={{ fontSize: "0.9rem", color: "#9ca3af" }}>
                  No spacecraft currently stationed here.
                </p>
              ) : (
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {stationed.map((s) => (
                    <li
                      key={s.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "1rem",
                        padding: "0.5rem 0"
                      }}
                    >
                      <div>
                        <p style={{ margin: 0 }}>{s.name}</p>
                        <p
                          style={{
                            margin: 0,
                            fontSize: "0.8rem",
                            color: "#9ca3af"
                          }}
                        >
                          Capacity:{" "}
                          <strong>{s.capacity.toLocaleString()}</strong>
                        </p>
                      </div>

                      <form
                        onSubmit={(event) =>
                          handleDispatch(s.id, planet.id, event)
                        }
                        style={{
                          display: "flex",
                          gap: "0.5rem",
                          alignItems: "center"
                        }}
                      >
                        <label style={{ fontSize: "0.8rem" }}>
                          Dispatch to:
                          <select name="targetPlanetId" defaultValue="">
                            <option value="" disabled>
                              Select destination
                            </option>
                            {planets
                              .filter((p) => p.id !== planet.id)
                              .map((p) => (
                                <option key={p.id} value={p.id}>
                                  {p.name}
                                </option>
                              ))}
                          </select>
                        </label>
                        <button type="submit">Dispatch</button>
                      </form>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default PlanetsPage;
