import { SpaceTravelMockApi } from "./SpaceTravelMockApi.js";

async function getPlanets() {
  try {
    const planets = await SpaceTravelMockApi.getPlanets();
    return { isError: false, data: planets };
  } catch (error) {
    return { isError: true, data: error };
  }
}

async function getSpacecrafts() {
  try {
    const spacecrafts = await SpaceTravelMockApi.getSpacecrafts();
    return { isError: false, data: spacecrafts };
  } catch (error) {
    return { isError: true, data: error };
  }
}

async function getSpacecraftById({ id }) {
  try {
    const spacecraft = await SpaceTravelMockApi.getSpacecraftById({ id });
    return { isError: false, data: spacecraft };
  } catch (error) {
    return { isError: true, data: error };
  }
}

async function buildSpacecraft(payload) {
  try {
    const spacecraft = await SpaceTravelMockApi.createSpacecraft(payload);
    return { isError: false, data: spacecraft };
  } catch (error) {
    return { isError: true, data: error };
  }
}

async function destroySpacecraftById({ id }) {
  try {
    await SpaceTravelMockApi.destroySpacecraftById({ id });
    return { isError: false, data: null };
  } catch (error) {
    return { isError: true, data: error };
  }
}

async function sendSpacecraftToPlanet({ spacecraftId, targetPlanetId }) {
  try {
    await SpaceTravelMockApi.sendSpacecraftToPlanet({
      spacecraftId,
      targetPlanetId
    });
    return { isError: false, data: null };
  } catch (error) {
    return { isError: true, data: error };
  }
}

export default {
  getPlanets,
  getSpacecrafts,
  getSpacecraftById,
  buildSpacecraft,
  destroySpacecraftById,
  sendSpacecraftToPlanet
};
