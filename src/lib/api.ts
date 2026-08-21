import { ScrapedModel, ChangeEvent } from "../types/model";
import { mockModels, mockChangeEvents } from "./mock-data";

// Every component should import getModels/getChangeEvents from HERE,
// never from mock-data.ts directly. When the FastAPI backend is ready,
// these two functions are the only things that change.

const USE_MOCK = true; // flip to false once the backend endpoint exists

export async function getModels(): Promise<ScrapedModel[]> {
  if (USE_MOCK) return mockModels;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/models`);
  if (!res.ok) throw new Error("Failed to fetch models");
  return res.json();
}

export async function getChangeEvents(): Promise<ChangeEvent[]> {
  if (USE_MOCK) return mockChangeEvents;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/changes`);
  if (!res.ok) throw new Error("Failed to fetch change events");
  return res.json();
}

export async function getModelBySlug(
  slug: string
): Promise<ScrapedModel | undefined> {
  const models = await getModels();
  return models.find((m) => m.model_slug === slug);
}