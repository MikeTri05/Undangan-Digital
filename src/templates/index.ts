import type { ComponentType } from "react";
import type { TemplateProps } from "./types";
import Elegan from "./elegan";
import Floral from "./floral";

export { daftarTemplate, type TemplateInfo } from "./daftar";

export const templates: Record<string, ComponentType<TemplateProps>> = {
  elegan: Elegan,
  floral: Floral,
};