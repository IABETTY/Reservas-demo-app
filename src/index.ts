import express from "express";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";

const port = Number(process.env.PORT ?? 3000);
const app = express();

const rocketRanges = ["suborbital", "orbital", "moon", "mars"] as const;
type RocketRange = (typeof rocketRanges)[number];

interface Rocket {
  id: string;
  name: string;
  range: RocketRange;
  capacity: number;
}

type RocketCreateInput = Omit<Rocket, "id">;
type RocketUpdateInput = Partial<RocketCreateInput>;

const rockets = new Map<string, Rocket>();

function isRocketRange(value: unknown): value is RocketRange {
  return typeof value === "string" && rocketRanges.includes(value as RocketRange);
}

function validateCreateRocketPayload(payload: unknown): { valid: true; value: RocketCreateInput } | { valid: false; message: string } {
  if (typeof payload !== "object" || payload === null) {
    return { valid: false, message: "Rocket payload must be an object." };
  }

  const record = payload as Record<string, unknown>;
  const { name, range, capacity } = record;

  if (typeof name !== "string" || name.trim().length === 0) {
    return { valid: false, message: "Rocket name is required." };
  }

  if (!isRocketRange(range)) {
    return {
      valid: false,
      message: "Rocket range must be one of: suborbital, orbital, moon, mars.",
    };
  }

  const numericCapacity = capacity;
  if (typeof numericCapacity !== "number" || !Number.isInteger(numericCapacity) || numericCapacity < 1 || numericCapacity > 10) {
    return {
      valid: false,
      message: "Rocket capacity must be an integer between 1 and 10 passengers.",
    };
  }

  return {
    valid: true,
    value: {
      name: name.trim(),
      range,
      capacity: numericCapacity,
    },
  };
}

function validateUpdateRocketPayload(payload: unknown): { valid: true; value: RocketUpdateInput } | { valid: false; message: string } {
  if (typeof payload !== "object" || payload === null) {
    return { valid: false, message: "Rocket payload must be an object." };
  }

  const record = payload as Record<string, unknown>;
  const updates: RocketUpdateInput = {};

  if (Object.prototype.hasOwnProperty.call(record, "name")) {
    const { name } = record;

    if (typeof name !== "string" || name.trim().length === 0) {
      return { valid: false, message: "Rocket name is required." };
    }

    updates.name = name.trim();
  }

  if (Object.prototype.hasOwnProperty.call(record, "range")) {
    const { range } = record;

    if (!isRocketRange(range)) {
      return {
        valid: false,
        message: "Rocket range must be one of: suborbital, orbital, moon, mars.",
      };
    }

    updates.range = range;
  }

  if (Object.prototype.hasOwnProperty.call(record, "capacity")) {
    const { capacity } = record;
    const numericCapacity = capacity;

    if (typeof numericCapacity !== "number" || !Number.isInteger(numericCapacity) || numericCapacity < 1 || numericCapacity > 10) {
      return {
        valid: false,
        message: "Rocket capacity must be an integer between 1 and 10 passengers.",
      };
    }

    updates.capacity = numericCapacity;
  }

  if (Object.keys(updates).length === 0) {
    return { valid: false, message: "At least one rocket field must be provided for update." };
  }

  return { valid: true, value: updates };
}

function getRocketById(id: string): Rocket | undefined {
  return rockets.get(id);
}

app.use(express.json());

app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.get("/rockets", (_request, response) => {
  response.json(Array.from(rockets.values()));
});

app.post("/rockets", (request, response) => {
  const validation = validateCreateRocketPayload(request.body);

  if (!validation.valid) {
    return response.status(400).json({ error: validation.message });
  }

  const rocket: Rocket = {
    id: randomUUID(),
    ...validation.value,
  };

  rockets.set(rocket.id, rocket);

  return response.status(201).json(rocket);
});

app.get("/rockets/:id", (request, response) => {
  const rocket = getRocketById(request.params.id);

  if (!rocket) {
    return response.status(404).json({ error: "Rocket not found." });
  }

  return response.json(rocket);
});

app.put("/rockets/:id", (request, response) => {
  const rocket = getRocketById(request.params.id);

  if (!rocket) {
    return response.status(404).json({ error: "Rocket not found." });
  }

  const validation = validateCreateRocketPayload(request.body);

  if (!validation.valid) {
    return response.status(400).json({ error: validation.message });
  }

  const updatedRocket: Rocket = {
    id: rocket.id,
    ...validation.value,
  };

  rockets.set(updatedRocket.id, updatedRocket);

  return response.json(updatedRocket);
});

app.patch("/rockets/:id", (request, response) => {
  const rocket = getRocketById(request.params.id);

  if (!rocket) {
    return response.status(404).json({ error: "Rocket not found." });
  }

  const validation = validateUpdateRocketPayload(request.body);

  if (!validation.valid) {
    return response.status(400).json({ error: validation.message });
  }

  const updatedRocket: Rocket = {
    ...rocket,
    ...validation.value,
  };

  rockets.set(updatedRocket.id, updatedRocket);

  return response.json(updatedRocket);
});

app.delete("/rockets/:id", (request, response) => {
  const rocket = getRocketById(request.params.id);

  if (!rocket) {
    return response.status(404).json({ error: "Rocket not found." });
  }

  rockets.delete(rocket.id);

  return response.json({
    message: "Rocket deleted successfully.",
    id: rocket.id,
  });
});

app.use((_request, response) => {
  response.status(404).json({ error: "Not found" });
});

export { app };

const isMainModule =
  typeof process.argv[1] === "string" &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMainModule) {
  app.listen(port, () => {
    console.log(`Rocket API listening on http://localhost:${port}`);
  });
}