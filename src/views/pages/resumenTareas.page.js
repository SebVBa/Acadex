import { layout } from "../layout.js";

export function resumenPage(tareas) {
    const pendientes = tareas.filter(
        tarea => tarea.estado === "pendiente"
    ).length;

    return layout(resumenPage);
}