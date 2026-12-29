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
      "previewVideo": "assets/remarcado-casa/preview-1.mp4",
      "downloads": {
        "zip": "assets/remarcado-casa/remarcado-casa.zip",
        "aep": "",
        "sourceVideo": ""
      },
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
            "img/remarcado-casa/01-12.webp"
          ]
        },
        {
          "t": "Efecto Trazo",
          "b": "Aplica **Efectos y ajustes preestablecidos > Generar > Trazo** y configura:\n\n- **Todas las máscaras:** activado\n- **Secuencia de trazos:** desactivado\n- **Estilo de pintura:** Sobre transparente\n- **Color:** `#FFFFFF`\n- **Tamaño del pincel:** `3`\n\nVuelve a cambiar la opacidad de la capa `CONTORNO` a **100%**.",
          "img": [
            "img/remarcado-casa/01-13.webp",
            "img/remarcado-casa/01-14.webp",
            "img/remarcado-casa/01-40.webp",
            "img/remarcado-casa/01-41.webp"
          ]
        },
        {
          "t": "Ajustar contorno al movimiento del video",
          "b": "Despliega la capa **CONTORNO > Máscaras > Máscara 1 > Trazado de máscara**.\n\n- Activa el cronómetro de **Trazado de máscara** para crear un keyframe al principio del video.\n- Crea un keyframe a la mitad del video.\n- Con el cursor en modo flecha, haz clic afuera del trazo (para ajustar punto por punto y no mover todos los puntos).\n- Haz clic en un punto y ajústalo al contorno de la casa; repite con todo el contorno.\n- Crea un keyframe al final del video y repite el ajuste de los puntos al contorno.\n- Selecciona todos los keyframes y presiona `F9`.\n\n> Puedes añadir o quitar puntos para ajustar mejor al contorno de la casa.",
          "img": [
            "img/remarcado-casa/01-17.webp",
            "img/remarcado-casa/01-18.webp",
            "img/remarcado-casa/01-19.webp",
            "img/remarcado-casa/01-20.webp"
          ]
        },
        {
          "t": "Animar el contorno",
          "b": "- Activa el cronómetro de **Fin**: `0%` al principio del video y `100%` a los `1,5 s`.\n- Selecciona los keyframes y presiona `F9` para suavizarlos.",
          "img": [
            "img/remarcado-casa/01-15.webp",
            "img/remarcado-casa/01-16.webp"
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
    },
    {
      "id": "gmy7f4etcp63",
      "e": "🎬",
      "t": "Remarcado Avenidas y Calles",
      "d": "",
      "level": "Básico",
      "time": "~15 min",
      "cover": "img/remarcado-avenida/00-1.webp",
      "previewVideo": "assets/remarcado-avenida/preview-2.mp4",
      "downloads": {
        "zip": "assets/remarcado-avenida/remarcado-avenida.zip",
        "aep": "",
        "sourceVideo": ""
      },
      "steps": [
        {
          "t": "Rastreo de cámara",
          "b": "Haz clic en tu video y aplica **Efectos y ajustes preestablecidos > Perspectiva > Rastreador de cámara 3D**.\n\nEspera a que termine de analizar la toma.\n\n> Si el rastreo falla, prueba con un fragmento más corto o con la calidad de vista previa en Completa.",
          "img": [
            "img/remarcado-avenida/01-1.webp"
          ]
        },
        {
          "t": "Establecer plano de suelo y origen",
          "b": "- Con Shift, selecciona 3 o 4 puntos sobre la calzada (no en techos), cerca del cruce\n- Clic derecho > Establecer plano de suelo y origen\n- Sobre los mismos puntos, **clic derecho > Crear sólido**\n- Ajusta la configuración de ese sólido y sube los pixeles para que cubra todas las avenidas y calles que se van a remarcar.\n- Sube su Escala (`S`) hasta que cubra toda la avenida. Lo que dibujes fuera del sólido no se verá (procura que se cubra todo con los pixeles y no con la escala para no reducir la calidad de los trazos)\n- Renómbralo (`BASE`) y duplícalo antes de dibujar. Guarda esa (`BASE`) oculta como copia limpia",
          "img": [
            "img/remarcado-avenida/02-1.webp",
            "img/remarcado-avenida/02-2.webp"
          ]
        },
        {
          "t": "Bordes de la avenida",
          "b": "- Duplica la capa `BASE`, renombrala a `BORDES_AV_1`.\n- Ajusta la opacidad a 10% (`T`)\n- Selecciona la pluma (`G`) y dibuja dos líneas abiertas, una por cada lado, de abajo hacia arriba.\n- Añade Trazo en **Efectos y ajustes preestablecidos > Generar > Trazo**, activa\n- Todas las máscaras: Activada\n- Secuencia de trazos: Desactivada (así se dibujan a la vez)\n- Estilo de pintura: Sobre transparente.\n- Color: `#FFFFFF`\n- Selecciona la capa (`BORDES_AV_1`) y sube la opacidad nuevamente a 100%\n- En el parámetro `FIN` crea un keyframe al inicio y otro después de `1 SEGUNDO`, el primer keyframe con `0%` y el segundo con `100%`",
          "img": [
            "img/remarcado-avenida/03-1.webp",
            "img/remarcado-avenida/03-2.webp",
            "img/remarcado-avenida/03-3.webp"
          ]
        },
        {
          "t": "Trazo estilo \"Neón\"",
          "b": "- Duplica la capa `BORDES_AV_1` (`Ctrl + D`) y renombrala `BORDES_AV_1_NEÓN_1`.\n- Selecciona `BORDES_AV_1_NEÓN_1` y aplica **Efectos y ajustes preestablecidos > Desenfocar y enfocar > Desenfoque Gaussiano**.\n- Ve a **Capa > Modo de fusión > Añadir**. (`F4`)\n- Cambia el color al que prefieras: `#FFD23F`.\n- **Tamaño del pincel:** `6` | **Desenfoque:** `10`.\n\nDuplica `BORDES_AV_1_NEÓN_1` (`Ctrl + D`)  y renombrala `BORDES_AV_1_NEÓN_2`:\n\n- **Tamaño del pincel:** `14` | **Desenfoque:** `40`.\n- Cambia la opacidad de `CONTORNO 3` a **60%** (`T`).\n\nOrdena las capas de arriba hacia abajo: `BORDES_AV_1`, `BORDES_AV_1_NEÓN_1` y `BORDES_AV_1_NEÓN_2`.",
          "img": [
            "img/remarcado-avenida/04-1.webp",
            "img/remarcado-avenida/04-2.webp"
          ]
        },
        {
          "t": "Cortes de calle de la avenida",
          "b": "- Duplica `BASE`, renómbrala `CORTE_AV_1_1` y súbela justo encima de `BORDES_AV_1`.\n- Activa su ojo, baja la opacidad al *10%* (`T`) y, con la pluma (`G`), dibuja un rectángulo cerrado sobre cada calle que cruza, un poco más ancho que la línea. Puedes hacer varios en la misma capa.\n- En la fila de `BORDES_AV_1`, busca la columna Mate de seguimiento (si no la ves, presiona (`F4`)) y elige `Mate alfa invertida CORTE_AV_1_1`.\n- Para un acabado más fino, selecciona la capa `CORTE_AV_1_1` , presiona (`F`) y pon un *Calado de máscara de `20`. Así los extremos se desvanecen en lugar de terminar en seco.\n- Duplica la capa `CORTE_AV_1_1` 2 veces y arrastra cada capa encima de las capas de bordes neón y vinculalos en la columna Mate de seguimiento (`F4`), con `Mate alfa invertida de la capa corte que corresponda`\n\n> El ojo de CORTE se apagará solo, y eso es normal. Las líneas quedarán cortadas en cada cruce.\n\n",
          "img": [
            "img/remarcado-avenida/05-1.webp",
            "img/remarcado-avenida/05-2.webp"
          ]
        },
        {
          "t": "Relleno",
          "b": "- Duplica la capa `BASE` y renómbrala a `RELLENO` (`Enter`).\n- Activa el ojo y baja la opacidad al `10%` (`T`).\n- Añade el efecto en **Efectos y ajustes preestablecidos > Generar > Relleno**.\n- **Color:** `#FFD23F`.\n- Cambia el modo de fusión a **Pantalla** (`F4` para ver la columna de modos).\n- Arrastra la capa debajo de las líneas de contorno.\n- Crea keyframes de opacidad (`T`): `0%` empezando `0,5 s` antes de que termine el dibujo del contorno, y `25%` cuando termina el dibujo.\n\n> Repite el trazado y relleno con todas las calles y avenidas",
          "img": [
            "img/remarcado-avenida/06-1.webp",
            "img/remarcado-avenida/06-2.webp",
            "img/remarcado-avenida/06-3.webp",
            "img/remarcado-avenida/06-4.webp"
          ]
        },
        {
          "t": "Oscurecer video para resaltar trazos y texto",
          "b": "- Crea una nueva capa sólida en **Capa > Nuevo > Sólido** (`Ctrl + Y`).\n- **Nombre:** `OSCURECER` | **Color:** `#000000`.\n- Haz clic en **Crear tamaño comp.**\n- Arrastra la capa debajo de todo y encima del video.\n- Ajusta la opacidad (`T`): `0%` al inicio y `30%` al final del dibujo del trazado.\n- Selecciona los keyframes y suavízalos con `F9`.",
          "img": [
            "img/remarcado-avenida/07-1.webp",
            "img/remarcado-avenida/07-2.webp"
          ]
        },
        {
          "t": "Texto en la avenida",
          "b": "Para crear el texto en el rastreador 3D:\n\n- Selecciona la capa del video, ve a **Controles de efectos** y marca la casilla de procesar puntos de seguimiento.\n- Elige 1 o 3 puntos de la avenida, haz `Clic derecho` y elige **Crear texto**.\n- Edita el texto: `Av. Cívica`.\n- Ajusta la escala, posición, orientación y rotación según la perspectiva.\n- En el panel **Carácter**, elige la fuente y color `#FFFFFF`, agrega espacio entre caracteres `100`.\n- Aplica **Efectos y ajustes preestablecidos > Perspectiva > Sombra paralela** con **50%** de opacidad y **30** de suavizado.\n- Duplica la capa y nombra todas las calles y avenidas.",
          "img": [
            "img/remarcado-avenida/08-1.webp",
            "img/remarcado-avenida/08-2.webp",
            "img/remarcado-avenida/08-3.webp"
          ]
        },
        {
          "t": "Transición del texto",
          "b": "- Ajusta el inicio del texto `0,5 s` antes de que termine el dibujo del contorno.\n- Crea keyframes de **Posición** y **Opacidad** (`P` y `Mayús + T`) `0,5 s` después del inicio del texto.\n- En el primer keyframe, coloca la posición más arriba y la opacidad en `0%`; en el segundo, deja la posición original y la opacidad en `100%`.\n- Suaviza los keyframes con `F9`.\n- Selecciona los 2 keyframes de posición, abre el **Editor de gráficos** y ajusta la curva de velocidad para una transición fluida.\n\n> Revisa el final de las capas de texto, contorno y relleno para que coincidan con el final del video.",
          "img": [
            "img/remarcado-avenida/14-1.webp",
            "img/remarcado-avenida/14-2.webp",
            "img/remarcado-avenida/14-3.webp"
          ]
        },
        {
          "t": "Remarcado de la casa",
          "b": "Para crear el texto en el rastreador 3D:\n\n- Selecciona la capa del video, ve a **Controles de efectos** y marca la casilla de procesar puntos de seguimiento.\n- Elige 1 o 3 puntos de la casa, haz `Clic derecho` y elige **Crear sólido**.\n- Renómbralo con `CONTORNO_CASA` (`Enter`)\n- Ajusta para que el sólido cubra toda la casa. (`S`).\n- Ajusta la opacidad a 10% (`T`)\n- Selecciona la pluma (`G`) y dibuja dos líneas abiertas, una por cada lado, de abajo hacia arriba.\n- Añade Trazo en **Efectos y ajustes preestablecidos > Generar > Trazo**, activa\n- **Todas las máscaras:** activado\n- **Secuencia de trazos:** activado\n- **Estilo de pintura:** Sobre transparente\n- **Color:** `#FFFFFF`\n- **Tamaño del pincel:** `20` *Ajusta al grosor que deseas*\n\nVuelve a cambiar la opacidad de la capa `CONTORNO_CASA` a **100%**.",
          "img": [
            "img/remarcado-avenida/09-1.webp",
            "img/remarcado-avenida/09-2.webp",
            "img/remarcado-avenida/09-3.webp"
          ]
        },
        {
          "t": "Ajustar contorno al movimiento del video",
          "b": "Despliega la capa **CONTORNO > Máscaras > Máscara 1 > Trazado de máscara**.\n\n- Activa el cronómetro de **Trazado de máscara** para crear un keyframe al principio del video.\n- Crea un keyframe a la mitad del video. (*Si es necesario, sino solo al final*)\n- Con el cursor en modo flecha, haz clic afuera del trazo (para ajustar punto por punto y no mover todos los puntos).\n- Haz clic en un punto y ajústalo al contorno de la casa; repite con todo el contorno.\n- Crea un keyframe al final del video y repite el ajuste de los puntos al contorno.\n- Selecciona todos los keyframes y presiona `F9`.\n\n> Puedes añadir o quitar puntos para ajustar mejor al contorno de la casa.",
          "img": [
            "img/remarcado-avenida/10-1.webp",
            "img/remarcado-avenida/10-2.webp"
          ]
        },
        {
          "t": "Animar el contorno",
          "b": "- Activa el cronómetro de **Fin**: `0%` al principio del video y `100%` a los `1,5 s`.\n- Selecciona los keyframes y presiona `F9` para suavizarlos.",
          "img": [
            "img/remarcado-avenida/11-1.webp",
            "img/remarcado-avenida/11-2.webp"
          ]
        },
        {
          "t": "Trazo estilo \"Neón\" casa",
          "b": "- Duplica la capa `CONTORNO_CASA`.\n- Selecciona `CONTORNO_CASA 2` y aplica **Efectos y ajustes preestablecidos > Desenfocar y enfocar > Desenfoque Gaussiano**.\n- Ve a **Capa > Modo de fusión > Añadir**.\n- Cambia el color al que prefieras: `#1200FF`.\n- **Tamaño del pincel:** `40` | **Desenfoque:** `10`.\n\nDuplica `CONTORNO_CASA 2` (`Ctrl + D`):\n\n- **Tamaño del pincel:** `80` | **Desenfoque:** `40`.\n- Cambia la opacidad de `CONTORNO_CASA 3` a **80%** (`T`).\n\nOrdena las capas de arriba hacia abajo: `CONTORNO_CASA`, `CONTORNO_CASA 2` y `CONTORNO_CASA 3`.",
          "img": [
            "img/remarcado-avenida/12-1.webp",
            "img/remarcado-avenida/12-2.webp"
          ]
        },
        {
          "t": "Relleno casa",
          "b": "- Duplica la capa `CONTORNO_CASA` y renómbrala a `RELLENO_CASA` (`Enter`).\n- Borra el efecto **Trazo** en **RELLENO > Efectos > Trazo**.\n- Añade el efecto en **Efectos y ajustes preestablecidos > Generar > Relleno**.\n- **Color:** `#FFD23F`.\n- Cambia el modo de fusión a **Pantalla** (`F4` para ver la columna de modos).\n- Arrastra la capa debajo de las líneas de contorno.\n- Crea keyframes de opacidad (`T`): `0%` empezando `0,5 s` antes de que termine el dibujo del contorno, y `25%` cuando termina el dibujo.",
          "img": [
            "img/remarcado-avenida/13-1.webp",
            "img/remarcado-avenida/13-2.webp"
          ]
        }
      ]
    }
  ]
};
