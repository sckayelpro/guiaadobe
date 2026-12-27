window.GUIDES_DATA = {
  "guides": [
    {
      "id": "remarcado-casa",
      "e": "🏠",
      "t": "Remarcado 3D de casa",
      "d": "Contorno amarillo que se dibuja y se rellena sobre el techo.",
      "level": "Básico",
      "time": "~5 min",
      "steps": [
        {
          "t": "Rastreo de cámara",
          "b": "Haz clic en tu video y aplica **Efecto > Rastreador de cámara 3D**.\n\nEspera a que termine de analizar la toma.\n\n> Si el rastreo falla, prueba con un fragmento más corto o con la calidad de vista previa en Completa.",
          "img": []
        },
        {
          "t": "Crear el sólido base",
          "b": "- Selecciona 3 o 4 puntos del techo con `Shift`\n- Clic derecho > **Establecer plano de suelo y origen**\n- Clic derecho > **Crear sólido**\n\nNómbralo `BASE` y duplícalo con `Ctrl+D` antes de dibujar.",
          "img": []
        },
        {
          "t": "Dibujar el contorno",
          "b": "En una copia de BASE usa la **pluma** y traza el borde de la casa, cerrando el trazado en el primer punto.",
          "img": [
            "img/ejemplo-mascara.svg"
          ]
        },
        {
          "t": "Efecto Trazo",
          "b": "**Efecto > Generar > Trazo**.\n\n- *Todas las máscaras*: activado\n- *Estilo de pintura*: Sobre transparente\n- Color: `#FFD23F`\n- Tamaño del pincel: entre 3 y 40 según la resolución",
          "img": [
            "img/ejemplo-trazo.svg"
          ]
        },
        {
          "t": "Animar el dibujo",
          "b": "Activa el cronómetro de **Fin**: `0%` al inicio y `100%` a 1,5 s.\n\nSelecciona los keyframes y presiona `F9` para suavizarlos.",
          "img": []
        },
        {
          "t": "Relleno",
          "b": "Duplica la capa, borra el Trazo, añade **Rellenar** `#FFD23F`, modo **Pantalla** y anima la opacidad de 0 a 25% al terminar el dibujo.\n\n> Para un barrido, añade **Transición lineal** con calado de 50.",
          "img": []
        }
      ]
    },
    {
      "id": "remarcado-avenidas",
      "e": "🛣️",
      "t": "Remarcado 3D de avenidas",
      "d": "Bordes, relleno, cortes en los cruces y nombres sobre la calzada.",
      "level": "Intermedio",
      "time": "~8 min",
      "steps": [
        {
          "t": "Base en la calzada",
          "b": "Con puntos sobre el asfalto: **Establecer plano de suelo y origen** y **Crear sólido**. Escálalo hasta cubrir toda la avenida.",
          "img": []
        },
        {
          "t": "Relleno de avenida",
          "b": "En una copia de BASE dibuja el contorno, añade **Rellenar**, modo **Pantalla** y opacidad 35%.",
          "img": []
        },
        {
          "t": "Bordes",
          "b": "Dibuja dos líneas abiertas, una por lado.\n\n- *Todas las máscaras*: activado\n- *Secuencia de trazos*: desactivado\n- Anima **Fin** de 0 a 100%",
          "img": []
        },
        {
          "t": "Cortes en los cruces",
          "b": "Crea una capa `CORTE` con rectángulos sobre cada calle y úsala como **Mate alfa invertido** de los bordes.",
          "img": []
        },
        {
          "t": "Nombre de la calle",
          "b": "**Crear texto** desde puntos de la calzada y gira en **Rotación Z** hasta seguir la avenida.",
          "img": []
        }
      ]
    },
    {
      "id": "punto-referencia",
      "e": "📍",
      "t": "Punto de referencia animado",
      "d": "Pin con línea que sube, punto viajero y pulso.",
      "level": "Intermedio",
      "time": "~6 min",
      "steps": [
        {
          "t": "Capa de forma",
          "b": "**Capa > Nuevo > Capa de forma** llamada `PIN`. Añade una elipse de 30 con relleno blanco y agrúpala con `Ctrl+G` como `Punto`.",
          "img": []
        },
        {
          "t": "Línea que sube",
          "b": "Con la pluma dibuja una línea vertical con solo **Trazo** de 5 px. Añade **Recortar trazados** y anima **Fin** de 0 a 100% en 1 s.",
          "img": []
        },
        {
          "t": "Punto viajero",
          "b": "Duplica `Punto` como `Viajero` y anima su **Posición** hasta la punta de la línea.",
          "img": []
        },
        {
          "t": "Pulso",
          "b": "Grupo aparte con elipse y trazo. Anima tamaño de 30 a 120 y opacidad a 0, con:\n\n```js\nloopOut(\"cycle\");\n```",
          "img": []
        },
        {
          "t": "Pegar a la escena",
          "b": "Activa el 3D, copia la posición de un nulo del rastreador y usa **Orientar hacia la cámara**.",
          "img": []
        }
      ]
    }
  ]
};
