import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  {
    ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Nederlandse content bevat veel apostroffen ("CTA's", "API's",
      // "projectpagina's"). Die hoeven in JSX-tekst niet ge-escaped te worden.
      "react/no-unescaped-entities": "off",
    },
  },
];

export default eslintConfig;
