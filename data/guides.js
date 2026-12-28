window.GUIDES_DATA = {
  "guides": [
    {
      "id": "remarcado-casa",
      "e": "🏠",
      "t": "Remarcado 3D de casa",
      "d": "Contorno amarillo que se dibuja y se rellena sobre la casa.",
      "level": "Básico",
      "time": "~10 min",
      "cover": "img/remarcado-casa/01-01.webp",
      "steps": [
        {
          "t": "Rastreo de cámara",
          "b": "Haz clic en tu video y aplica **Efectos y ajustes preestablecidos > Perspectiva > Rastreador de cámara 3D**.\n\nEspera a que termine de analizar la toma.\n\n> Si el rastreo falla, prueba con un fragmento más corto o con la calidad de vista previa en Completa.",
          "img": [
            "img/remarcado-casa/01-02.webp"
          ]
        },
        {
          "t": "Crear el sólido base",
          "b": "- Selecciona 1 punto del frontis de la casa con `Clic izquierdo`.\n- Clic derecho > **Crear sólido y cámara**.\n- Clic derecho > **Crear sólido**.\n- Selecciona el sólido y ve a **Capa > Configuración de sólidos** `Ctrl + Mayús + Y`.\n- Ajusta los píxeles hasta que el cuadro esté a punto de cubrir la casa y acepta.\n- Ajusta la escala del sólido hasta cubrir cada parte que será remarcada a lo largo del video.\n\nNómbralo `BASE` y duplícalo con `Ctrl + D` antes de dibujar.",
          "img": [
            
            "img/remarcado-casa/01-06.webp",
            "img/remarcado-casa/01-07.webp",
            "img/remarcado-casa/01-03.webp",
            "img/remarcado-casa/01-08.webp",
            "img/remarcado-casa/01-09.webp",
            "img/remarcado-casa/01-05.webp",
            "img/remarcado-casa/01-10.webp"
          ]
        },
        {
          "t": "Dibujar el contorno",
          "b": "- Nombra una copia de `BASE` como `CONTORNO`.\n- Cambia la opacidad a **10%** (`T`).\n- Usa la herramienta **Pluma** (`G`) y traza el borde de la casa (ajusta el zoom para mayor precisión).\n- Cierra el trazado haciendo clic en el primer punto.",
          "img": [
            "img/remarcado-casa/01-11.webp",
            "img/remarcado-casa/01-12.webp",
          ]
        },
        {
          "t": "Efecto Trazo",
          "b": "Aplica **Efectos y ajustes preestablecidos > Generar > Trazo** y configura:\n\n- **Todas las máscaras:** activado\n- **Secuencia de trazos:** desactivado\n- **Estilo de pintura:** Sobre transparente\n- **Color:** `#FFFFFF`\n- **Tamaño del pincel:** `3`\n\nVuelve a cambiar la opacidad de la capa `CONTORNO` a **100%**.",
          "img": [
            "img/remarcado-casa/01-13.webp",
            "img/remarcado-casa/01-14.webp",
            "img/remarcado-casa/01-40.webp",
            "img/remarcado-casa/01-41.webp",
            
          ]
        },
        {
          "t": "Ajustar contorno al movimiento del video",
          "b": "Despliega la capa **CONTORNO > Máscaras > Máscara 1 > Trazado de máscara**.\n\n- Activa el cronómetro de **Trazado de máscara** para crear un keyframe al principio del video.\n- Crea un keyframe a la mitad del video.\n- Con el cursor en modo flecha, haz clic afuera del trazo (para ajustar punto por punto y no mover todos los puntos).\n- Haz clic en un punto y ajústalo al contorno de la casa; repite con todo el contorno.\n- Crea un keyframe al final del video y repite el ajuste de los puntos al contorno.\n- Selecciona todos los keyframes y presiona `F9`.\n\n> Puedes añadir o quitar puntos para ajustar mejor al contorno de la casa.",
          "img": [
            "img/remarcado-casa/01-17.webp",
            "img/remarcado-casa/01-18.webp",
            "img/remarcado-casa/01-19.webp",
            "img/remarcado-casa/01-20.webp",
            
                       
          ]
        },
        {
          "t": "Animar el contorno",
          "b": "- Activa el cronómetro de **Fin**: `0%` al principio del video y `100%` a los `1,5 s`.\n- Selecciona los keyframes y presiona `F9` para suavizarlos.",
          "img": [
            
            "img/remarcado-casa/01-15.webp",
            "img/remarcado-casa/01-16.webp",
          ]
        },
        {
          "t": "Trazo estilo \"Neón\"",
          "b": "- Duplica la capa `CONTORNO`.\n- Selecciona `CONTORNO 2` y aplica **Efectos y ajustes preestablecidos > Desenfocar y enfocar > Desenfoque Gaussiano**.\n- Ve a **Capa > Modo de fusión > Añadir**.\n- Cambia el color al que prefieras: `#FFD23F`.\n- **Tamaño del pincel:** `6` | **Desenfoque:** `10`.\n\nDuplica `CONTORNO 2` (`Ctrl + D`):\n\n- **Tamaño del pincel:** `14` | **Desenfoque:** `40`.\n- Cambia la opacidad de `CONTORNO 3` a **60%** (`T`).\n\nOrdena las capas de arriba hacia abajo: `CONTORNO`, `CONTORNO 2` y `CONTORNO 3`.",
          "img": [
             "img/remarcado-casa/01-21.webp",
"img/remarcado-casa/01-22.webp",
            "img/remarcado-casa/01-23.webp",
            "img/remarcado-casa/01-24.webp"
          ]
        },
        {
          "t": "Relleno",
          "b": "- Duplica la capa `CONTORNO` y renómbrala a `RELLENO` (`Enter`).\n- Borra el efecto **Trazo** en **RELLENO > Efectos > Trazo**.\n- Añade el efecto en **Efectos y ajustes preestablecidos > Generar > Relleno**.\n- **Color:** `#FFD23F`.\n- Cambia el modo de fusión a **Pantalla** (`F4` para ver la columna de modos).\n- Arrastra la capa debajo de las líneas de contorno.\n- Crea keyframes de opacidad (`T`): `0%` empezando `0,5 s` antes de que termine el dibujo del contorno, y `25%` cuando termina el dibujo.",
          "img": [
            "img/remarcado-casa/01-25.webp",
            "img/remarcado-casa/01-26.webp",
            "img/remarcado-casa/01-27.webp",
            "img/remarcado-casa/01-28.webp"
          ]
        },
        {
          "t": "Oscurecer el video para resaltar",
          "b": "- Crea una nueva capa sólida en **Capa > Nuevo > Sólido** (`Ctrl + Y`).\n- **Nombre:** `OSCURECER` | **Color:** `#000000`.\n- Haz clic en **Crear tamaño comp.**\n- Arrastra la capa debajo de todo y encima del video.\n- Ajusta la opacidad (`T`): `0%` al inicio y `30%` al final del dibujo del trazado.\n- Selecciona los keyframes y suavízalos con `F9`.",
          "img": [
            "img/remarcado-casa/01-29.webp",
            "img/remarcado-casa/01-30.webp",
            "img/remarcado-casa/01-31.webp",
            "img/remarcado-casa/01-32.webp"
          ]
        },
        {
          "t": "Texto",
          "b": "Para crear el texto en el rastreador 3D:\n\n- Selecciona la capa del video, ve a **Controles de efectos** y marca la casilla de procesar puntos de seguimiento.\n- Elige 1 o 3 puntos según la perspectiva deseada, haz `Clic derecho` y elige **Crear texto**.\n- Edita el texto: `200 m²` (usa `Alt + 253` en el teclado numérico para el superíndice `²`).\n- Ajusta la escala, posición, orientación y rotación según la perspectiva.\n- En el panel **Carácter**, elige la fuente y color `#FFFFFF`.\n- Aplica **Efectos y ajustes preestablecidos > Perspectiva > Sombra paralela** con **50%** de opacidad y **30** de suavizado.\n- Duplica la capa, cambia el texto a `SUPERFICIE` y ajústalo debajo de `200 m²`.\n- Cambia el color a `#C6FF00` y el espacio entre caracteres a **200**.",
          "img": [
            "img/remarcado-casa/01-33.webp",
            "img/remarcado-casa/01-34.webp",
            "img/remarcado-casa/01-35.webp",
            "img/remarcado-casa/01-36.webp"
          ]
        },
        {
          "t": "Transición del texto",
          "b": "- Ajusta el inicio del texto `0,5 s` antes de que termine el dibujo del contorno.\n- Crea keyframes de **Posición** y **Opacidad** (`P` y `Mayús + T`) `0,5 s` después del inicio del texto.\n- En el primer keyframe, coloca la posición más arriba y la opacidad en `0%`; en el segundo, deja la posición original y la opacidad en `100%`.\n- Suaviza los keyframes con `F9`.\n- Selecciona los 2 keyframes de posición, abre el **Editor de gráficos** y ajusta la curva de velocidad para una transición fluida.\n\n> Revisa el final de las capas de texto, contorno y relleno para que coincidan con el final del video.",
          "img": [
            "img/remarcado-casa/01-38.webp",
            "img/remarcado-casa/01-37.webp",
            "img/remarcado-casa/01-39.webp"
          ]
        }
      ]
    }
  ]
};
