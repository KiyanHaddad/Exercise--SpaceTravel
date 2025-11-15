import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";
import PropTypes from "prop-types";
import SpaceTravelApi from "../services/SpaceTravelApi.js";

const SpaceTravelContext = createContext(null);

export function SpaceTravelProvider({ children }) {
  const [planets, setPlanets] = useState([]);
  const [spacecrafts, setSpacecrafts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [globalError, setGlobalError] = useState(null);

  const handleError = (error) => {
    if (!error) {
      setGlobalError(null);
      return;
    }
    if (error.message) {
      setGlobalError(error.message);
    } else {
      setGlobalError(String(error));
    }
  };

  const loadInitialData = async () => {
    setLoading(true);
    handleError(null);

    try {
      const [planetsRes, spacecraftsRes] = await Promise.all([
        SpaceTravelApi.getPlanets(),
        SpaceTravelApi.getSpacecrafts()
      ]);

      if (planetsRes.isError) throw planetsRes.data;
      if (spacecraftsRes.isError) throw spacecraftsRes.data;

      setPlanets(planetsRes.data);
      setSpacecrafts(spacecraftsRes.data);
    } catch (error) {
      handleError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  const refreshSpacecrafts = async () => {
    const res = await SpaceTravelApi.getSpacecrafts();
    if (res.isError) throw res.data;
    setSpacecrafts(res.data);
  };

  const refreshPlanets = async () => {
    const res = await SpaceTravelApi.getPlanets();
    if (res.isError) throw res.data;
    setPlanets(res.data);
  };

  const createSpacecraft = async ({ name, capacity, description }) => {
    setLoading(true);
    handleError(null);

    try {
      const res = await SpaceTravelApi.buildSpacecraft({
        name,
        capacity: Number(capacity),
        description
      });

      if (res.isError) throw res.data;

      await refreshSpacecrafts();
    } catch (error) {
      handleError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const decommissionSpacecraft = async (id) => {
    setLoading(true);
    handleError(null);

    try {
      const res = await SpaceTravelApi.destroySpacecraftById({ id });
      if (res.isError) throw res.data;

      await Promise.all([refreshSpacecrafts(), refreshPlanets()]);
    } catch (error) {
      handleError(error);
    } finally {
      setLoading(false);
    }
  };

  const dispatchSpacecraft = async (spacecraftId, targetPlanetId) => {
    setLoading(true);
    handleError(null);

    try {
      const res = await SpaceTravelApi.sendSpacecraftToPlanet({
        spacecraftId,
        targetPlanetId
      });

      if (res.isError) throw res.data;

      await Promise.all([refreshSpacecrafts(), refreshPlanets()]);
    } catch (error) {
      handleError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const fetchSpacecraftById = async (id) => {
    setLoading(true);
    handleError(null);

    try {
      const res = await SpaceTravelApi.getSpacecraftById({ id });
      if (res.isError) throw res.data;

      return res.data;
    } catch (error) {
      handleError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    planets,
    spacecrafts,
    loading,
    globalError,
    createSpacecraft,
    decommissionSpacecraft,
    dispatchSpacecraft,
    fetchSpacecraftById
  };

  return (
    <SpaceTravelContext.Provider value={value}>
      {children}
    </SpaceTravelContext.Provider>
  );
}

SpaceTravelProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export function useSpaceTravel() {
  const context = useContext(SpaceTravelContext);
  if (!context) {
    throw new Error("useSpaceTravel must be used inside SpaceTravelProvider");
  }
  return context;
}
