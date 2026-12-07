import type { ComponentType } from "react";
import type { TemplateProps } from "./types";
import Elegan from "./elegan";

export { daftarTemplate, type TemplateInfo } from "./daftar";

export const templates: Record<string, ComponentType<TemplateProps>> = {
  elegan: Elegan,
  floral: Elegan, // sementara, sampai template floral dibuat
};