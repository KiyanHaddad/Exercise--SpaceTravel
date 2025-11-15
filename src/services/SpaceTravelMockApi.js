// Simple mock backend stored in localStorage.
// In your real starter, this would already exist.

const STORAGE_KEY = "space-travel-data";

function seedIfEmpty() {
  const existing = window.localStorage.getItem(STORAGE_KEY);
  if (existing) return JSON.parse(existing);

  const initialData = {
    planets: [
      {
        id: 1,
        name: "Earth",
        currentPopulation: 8000000000,
        pictureUrl: []
      },
      {
        id: 2,
        name: "Mars",
        currentPopulation: 500000,
        pictureUrl: []
      },
      {
        id: 3,
        name: "Europa",
        currentPopulation: 120000,
        pictureUrl: []
      }
    ],
    spacecrafts: [
      {
        id: "SC-001",
        name: "Aurora",
        capacity: 1000000,
        description: "Flagship evacuation vessel.",
        pictureUrl: [],
        currentLocation: 1
      },
      {
        id: "SC-002",
        name: "Odyssey",
        capacity: 700000,
        description: "Long-range colony ship.",
        pictureUrl: [],
        currentLocation: 2
      }
    ]
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
  return initialData;
}

function readStorage() {
  return seedIfEmpty();
}

function writeStorage(data) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const SpaceTravelMockApi = {
  async getPlanets() {
    await delay();
    const data = readStorage();
    return data.planets;
  },

  async getSpacecrafts() {
    await delay();
    const data = readStorage();
    return data.spacecrafts;
  },

  async getSpacecraftById({ id }) {
    await delay();
    const data = readStorage();
    const found = data.spacecrafts.find((s) => s.id === id);
    if (!found) {
      throw new Error("Spacecraft not found.");
    }
    return found;
  },

  async createSpacecraft({ name, capacity, description, pictureUrl }) {
    await delay();
    const data = readStorage();
    const newId = `SC-${Date.now()}`;
    const spacecraft = {
      id: newId,
      name,
      capacity: Number(capacity),
      description,
      pictureUrl: pictureUrl || [],
      currentLocation: 1 // Start on Earth
    };
    data.spacecrafts.push(spacecraft);
    writeStorage(data);
    return spacecraft;
  },

  async destroySpacecraftById({ id }) {
    await delay();
    const data = readStorage();
    const index = data.spacecrafts.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new Error("Spacecraft not found.");
    }
    data.spacecrafts.splice(index, 1);
    writeStorage(data);
  },

  async sendSpacecraftToPlanet({ spacecraftId, targetPlanetId }) {
    await delay();
    const data = readStorage();

    const spacecraft = data.spacecrafts.find((s) => s.id === spacecraftId);
    if (!spacecraft) throw new Error("Spacecraft not found.");

    const sourcePlanet = data.planets.find(
      (p) => p.id === spacecraft.currentLocation
    );
    const targetPlanet = data.planets.find((p) => p.id === targetPlanetId);

    if (!targetPlanet) throw new Error("Target planet not found.");

    if (sourcePlanet.id === targetPlanet.id) {
      throw new Error("Source and target planets must be different.");
    }

    // Transfer people up to spacecraft capacity
    const availableToMove = Math.min(
      spacecraft.capacity,
      sourcePlanet.currentPopulation
    );

    sourcePlanet.currentPopulation -= availableToMove;
    targetPlanet.currentPopulation += availableToMove;

    spacecraft.currentLocation = targetPlanet.id;

    writeStorage(data);
  }
};
