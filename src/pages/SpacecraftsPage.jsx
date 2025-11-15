import React from "react";
import { Link } from "react-router-dom";
import { useSpaceTravel } from "../context/SpaceTravelContext.jsx";

function SpacecraftsPage() {
  const { spacecrafts, decommissionSpacecraft } = useSpaceTravel();

  const handleDecommission = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to decommission this spacecraft?"
    );
    if (confirmed) {
      decommissionSpacecraft(id);
    }
  };

  return (
    <section>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "1rem"
        }}
      >
        <div>
          <h2>Spacecrafts</h2>
          <p>List of all active spacecraft in the fleet.</p>
        </div>
        <Link to="/spacecrafts/new">Construct new spacecraft</Link>
      </header>

      {spacecrafts.length === 0 ? (
        <p>No spacecrafts available. Construct one to begin.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {spacecrafts.map((s) => (
            <li
              key={s.id}
              style={{
                border: "1px solid #1f2937",
                borderRadius: "0.5rem",
                padding: "0.75rem 1rem",
                marginBottom: "0.75rem",
                display: "flex",
                justifyContent: "space-between",
                gap: "1rem"
              }}
            >
              <div>
                <h3 style={{ margin: "0 0 0.25rem" }}>{s.name}</h3>
                <p style={{ margin: 0, fontSize: "0.9rem" }}>{s.description}</p>
                <p
                  style={{
                    marginTop: "0.5rem",
                    fontSize: "0.8rem",
                    color: "#9ca3af"
                  }}
                >
                  Capacity: <strong>{s.capacity.toLocaleString()}</strong>
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                  alignItems: "flex-end"
                }}
              >
                <Link to={`/spacecrafts/${s.id}`}>View details</Link>
                <button type="button" onClick={() => handleDecommission(s.id)}>
                  Decommission
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default SpacecraftsPage;
