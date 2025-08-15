"""Welcome to Reflex! This file outlines the steps to create a basic app."""

import reflex as rx
from rxconfig import config


class State(rx.State):
    nombre: str = "Mundo"

    def cambiar_nombre(self, nuevo_nombre: str):  # Corregir la indentación aquí
        self.nombre = nuevo_nombre  # También corregir la indentación aquí
    
def index():
    return rx.center(
        rx.vstack(
            rx.heading(f"¡Hola, {State.nombre}!", size='3'),  # Cambié 'Estado' por 'State' para que sea consistente
            rx.input(
                placeholder="Escribe tu nombre",
                on_change=State.cambiar_nombre,  # Cambié 'Estado' por 'State'
            ),
            spacing="4",
            padding="10",
            border_radius="lg",
            box_shadow="lg",
        ),
        height="100vh",
    )


app = rx.App()
app.add_page(index)

