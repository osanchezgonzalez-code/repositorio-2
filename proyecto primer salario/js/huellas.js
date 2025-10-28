// --- DATOS DE LOS PERRITOS ---
const perros = [
  // Machos
  { id: 1, name: "Carlos Ruiz", image: "img/carls.png", description: "Carlos compró el kit digital, descargó todas las plantillas y el e-book. Inmediatamente después, solicitó un reembolso a su banco (un contracargo), alegando que el producto no fue el descrito y que era información que podía encontrar gratis." },
  { id: 2, name: "Javier Torres", image: "img/javier.png", description: "Javier proviene de una familia adinerada; este es su primer trabajo real, pero no lo necesita. Durante el taller de onboarding, fue disruptivo, calificó el consejo de ahorrar el 10% como condescendiente y para pobres." },
  { id: 3, name: "Laura Gomez", image: "img/laura.png", description: "Laura esperaba que la asesoría le diera secretos de inversión para duplicar su primer sueldo rápidamente (ej. criptomonedas, trading). Cuando el asesor se centró en la importancia de un fondo de emergencia, pagar deudas y crear un presupuesto, Laura se sintió defraudada" },
  { id: 4, name: "Miguel sanchez", image: "img/dormido.png", description: "Ansioso por su primer pago, Miguel compró el kit en un impulso a las 2 AM. Recibió el correo de descarga, lo marcó como importante para verlo el fin de semana... y nunca lo abrió. Se sintió abrumado por el trabajo y ahora, meses después, ver el correo de la empresa solo le genera culpa por el dinero gastado. Su experiencia es mala, aunque fue por su propia inacción." },
  { id: 5, name: "Veronica Diaz",  image: "img/vero.png", description: "Verónica asistió al taller virtual porque era requisito de su empresa. Estuvo presente, pero con la cámara apagada y respondiendo correos al mismo tiempo. No aprendió nada nuevo, pero tampoco le molestó. Si le preguntan, dirá: Estuvo bien, normal. No generó ningún impacto en ella, ni positivo ni negativo." },

  { id: 6, name: "David luna", image: "img/david.png", description: "David se unió al grupo de Telegram pero nunca interactúa. No postea, no pregunta, solo lee. Gracias a los tips rápidos que se comparten y a un reto de ahorro que vio, empezó a guardar $100 MXN a la semana. El servicio le ha dado un valor pequeño pero tangible sin ningún costo. Está satisfecho, pero no es un fan." },
  { id: 7, name: "Sofia Mendoza", image: "img/sofia.png", description: "Sofía odiaba la idea de un presupuesto; le parecía restrictivo. Tomó el taller de 60 minutos esperando aburrirse. Sin embargo, la plantilla de Excel proporcionada era simple y el método (ej. 50/30/20) le pareció lógico. Aplicó el presupuesto y, por primera vez, llegó al final de la quincena sin estar en ceros. El resultado la convenció." },
  { id: 8, name: "Omar Ramos",image: "img/omar.png", description: ": Omar es el primero de su familia en tener un trabajo profesional. Estaba aterrorizado de hacerlo mal con su dinero y tenía mucha presión familiar. El taller grupal le explicó su recibo (IMSS, ISR) y la sesión 1-a-1 le dio un plan claro para ayudar a sus padres y empezar su propio fondo de emergencia. Siente un enorme alivio y gratitud hacia su empresa por ofrecer este beneficio." },
  { id: 9, name: "elena flores",image: "img/elena.png", description: "Elena compró el Kit y se unió a la comunidad de pago. Es la miembro más activa. Usa las plantillas del kit y postea sus victorias en la comunidad (¡Ya completé mi primer mes de fondo de emergencia!). Anima a otros miembros, comparte sus propios tips y ha traído a dos amigos al Club. La combinación de herramientas y comunidad la hizo sentir en control total." },
  { id: 10, name: "alejandro silva",image: "img/xavier.png", description: "Alejandro recibió su primer sueldo junto con un bono de entrada de $120,000 MXN. Su impulso era comprarse un auto de segunda mano o invertirlo todo en cripto. Su asesor 1-a-1 lo aterrizó, le advirtió sobre la inflación del estilo de vida y le ayudó a crear un plan: liquidar su deuda estudiantil, invertir el 60% en un fondo indexado (GBM) y dejar solo el 10% para un gasto de recompensa (un viaje). Un año después, sus finanzas están sólidas, mientras que otros colegas que recibieron el mismo bono ya lo gastaron todo. Alejandro siente que esa asesoría le salvó el futuro financiero." },
];

// Obtener los contenedores y botones del DOM
const perrosContainer = document.getElementById("perros-container");
const filterButtons = document.querySelectorAll(".filter-btn");

// Función para renderizar las tarjetas de los perros
function renderPerros(genero) {
    let perrosToRender = [];
    if (genero === "all") {
        perrosToRender = perros;
    } else {
        perrosToRender = perros.filter(perro => perro.genero === genero);
    }

    // Limpia el contenedor antes de renderizar
    perrosContainer.innerHTML = '';

    if (!perrosToRender || perrosToRender.length === 0) {
        perrosContainer.innerHTML = '<p class="text-center w-100">No hay perritos disponibles para esta categoría.</p>';
        return;
    }

    // Crea y agrega las tarjetas de los perros
    perrosToRender.forEach(perro => {
        const cardHtml = `
            <figure class="perro-card" data-gender="${perro.genero}">
                <img src="${perro.image}" alt="Perro en adopción, nombre: ${perro.name}">
                <figcaption>
                ${perro.name}
            </figcaption>
                <div class="card-description">
                    <p>${perro.description}</p>
                </div>
            </figure>
        `;
        perrosContainer.innerHTML += cardHtml;
    });
}

// Agrega event listeners a los botones de filtro
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const genero = button.dataset.category;

        // Remueve la clase 'active' de todos los botones
        filterButtons.forEach(btn => btn.classList.remove("active"));
        // Agrega la clase 'active' al botón clickeado
        button.classList.add("active");
        
        // Renderiza las tarjetas con el filtro seleccionado
        renderPerros(genero);
    });
});

// Renderizar todos los perros al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    renderPerros('all');
});

// Función para el botón de volver al inicio
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}