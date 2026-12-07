import type { ComponentType } from "react";
import type { TemplateProps } from "./types";
import Elegan from "./elegan";

export const templates: Record<string, ComponentType<TemplateProps>> = {
  elegan: Elegan,
  floral: Elegan, // sementara, nanti diganti template floral sendiri
};