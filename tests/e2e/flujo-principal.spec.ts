import { test, expect } from "@playwright/test";

// Flujo principal de HU-001 (specs/HU-001/spec.md): iniciar una historia, completar
// la narrativa base con el formulario guiado y retomarla tras recargar (R6, R12, R9).
// Cada test de Playwright corre en un contexto nuevo, con IndexedDB vacía.

test("Crear una historia con el formulario guiado y retomarla tras recargar", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Nueva historia" }).click();
  await expect(page).toHaveURL(/\/historias\/.+/);

  // Paso 1: título y tipo de historia.
  await expect(page.getByRole("heading", { name: "1. Título y tipo de historia" })).toBeVisible();
  await page.getByRole("textbox", { name: "Título" }).fill("Registrar cliente nuevo");
  await page.getByRole("combobox", { name: "Tipo de historia" }).selectOption("Formulario");
  await page.getByRole("button", { name: "Siguiente" }).click();

  // Paso 2: narrativa.
  await expect(page.getByRole("heading", { name: "2. Narrativa" })).toBeVisible();
  await page.getByRole("textbox", { name: "Como" }).fill("asesor comercial");
  await page.getByRole("textbox", { name: "Quiero" }).fill("registrar un cliente nuevo");
  await page.getByRole("textbox", { name: "Para" }).fill("tener sus datos de contacto disponibles");

  // R6: avanzar de paso guarda el borrador.
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.getByRole("heading", { name: "3. Criterios de aceptación" })).toBeVisible();

  // R12: al recargar, la historia se retoma con todo lo guardado.
  await page.reload();
  await expect(page.getByRole("textbox", { name: "Título" })).toHaveValue("Registrar cliente nuevo");
  await expect(page.getByRole("combobox", { name: "Tipo de historia" })).toHaveValue("Formulario");

  await page.getByRole("button", { name: "2. Narrativa" }).click();
  await expect(page.getByRole("textbox", { name: "Como" })).toHaveValue("asesor comercial");
  await expect(page.getByRole("textbox", { name: "Quiero" })).toHaveValue("registrar un cliente nuevo");
  await expect(page.getByRole("textbox", { name: "Para" })).toHaveValue(
    "tener sus datos de contacto disponibles",
  );
});

test("Sin tipo de historia no se puede entrar al paso de casos borde", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Nueva historia" }).click();

  // R16: el paso 4 exige tener elegido el tipo.
  await expect(page.getByRole("button", { name: "4. Casos borde" })).toBeDisabled();
  await expect(page.getByText("Elige el tipo de historia para ver los casos borde.")).toBeVisible();

  await page.getByRole("combobox", { name: "Tipo de historia" }).selectOption("Listado/Reporte");
  await expect(page.getByRole("button", { name: "4. Casos borde" })).toBeEnabled();
  await expect(page.getByText("Elige el tipo de historia para ver los casos borde.")).toBeHidden();
});
