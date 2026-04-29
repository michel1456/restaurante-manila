
async function MostrarBebidas(bebidas) {
    const bebidasInfo = document.getElementById("bebidasInfo");
    bebidasInfo.innerHTML = "";

    for (let bebida of bebidas) {
        const divBebida = document.createElement("div");
        divBebida.classList.add("catalogo-tarjeta");
        const imagenBebida = document.createElement("img");
        const nombreBebida = document.createElement("h2");
        const ingredientesBebida = document.createElement("ul");
        const ingredientesTitulo = document.createElement("p");

        imagenBebida.src = bebida.strDrinkThumb;
        nombreBebida.textContent = bebida.strDrink;
        ingredientesTitulo.textContent = "Ingredientes:";
        ingredientesBebida.appendChild(ingredientesTitulo)


        
        for (let i = 1; i <= 5; i++) {
            const ingrediente = bebida["strIngredient" + i];
            if (ingrediente) {
                const li = document.createElement("li");
                li.textContent = ingrediente;
                ingredientesBebida.appendChild(li);
            }
        }

        divBebida.appendChild(imagenBebida);
        divBebida.appendChild(nombreBebida);
        divBebida.appendChild(ingredientesBebida);
        bebidasInfo.appendChild(divBebida);
    }
}



async function buscarPornombre(){
    const nombreBebida = document.getElementById("nbebida").value;
    const Link = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${nombreBebida}`;

    try {
        const respuesta = await fetch(Link);
          if (respuesta.status === 200) {
                const datos = await respuesta.json();
                if (datos.drinks) {
                    MostrarBebidas(datos.drinks);
                    console.log(datos.drinks)
                } else {
                    alert("Cóctel no encontrado, inténtelo de nuevo");
                }
            } else {
                alert("Error al buscar el cóctel, inténtelo de nuevo");
            }
        }
    catch (error) {
        console.log(error);
    }
}

async function IngredientePorNombre() {
    const nombreIg = document.getElementById("ningrediente").value;
    const respu = `https://www.thecocktaildb.com/api/json/v1/1/filter.php?i=${nombreIg}`; 
    try {
        const respuestas = await fetch(respu);
        if (respuestas.status === 200) {
            const datos = await respuestas.json();
            if (datos.drinks) {
                MostrarBebidas(datos.drinks); 
                console.log(datos.drinks)
            } else {
                alert("Ingrediente no encontrado, inténtelo de nuevo");
            }
        } else {
            alert("Error al buscar el ingrediente, inténtelo de nuevo");
        }
    } catch (error) {
        console.log(error);
    }
}



async function FiltrarPorTipo() {
    const Tipo = document.getElementById("tipo-bebida").value;
    if(Tipo === "alcohol"){
        const respu = `https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=Alcoholic`;
    try {
        const respuestas = await fetch(respu);
        if (respuestas.status === 200) {
            const datos = await respuestas.json();
            if (datos.drinks) {
                MostrarBebidas(datos.drinks); 
            } else {
                alert("No se encontraron bebidas de este tipo, inténtelo de nuevo");
            }
        } else {
            alert("Error al filtrar por tipo, inténtelo de nuevo");
        }
    } catch (error) {
        console.log(error);
        }
    }
    else{
        const respu = `https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=Non_Alcoholic`;
        try {
            const respuestas = await fetch(respu);
            if (respuestas.status === 200) {
                const datos = await respuestas.json();
                if (datos.drinks) {
                    MostrarBebidas(datos.drinks); 
                } else {
                    alert("No se encontraron bebidas de este tipo, inténtelo de nuevo");
                }
            } else {
                alert("Error al filtrar por tipo, inténtelo de nuevo");
            }
        } catch (error) {
            console.log(error);
            }
    }

    
    
}


async function FiltrarPorCategoria() {
    const clase = document.getElementById("cate-bebida").value;
    if(clase ==="Ordinaria"){
        try {
            const respuestas = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Ordinary_Drink`);
            if (respuestas.status === 200) {
                const datos = await respuestas.json();
                if (datos.drinks) {
                    MostrarBebidas(datos.drinks); 
                } else {
                    alert("No se encontraron bebidas en esta categoría, inténtelo de nuevo");
                }
            } else {
                alert("Error al filtrar por categoría, inténtelo de nuevo");
            }
        } catch (error) {
            console.log(error);
        }
    }
    else{
        try {
            const respuestas = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Cocktail`);
            if (respuestas.status === 200) {
                const datos = await respuestas.json();
                if (datos.drinks) {
                    MostrarBebidas(datos.drinks); 
                } else {
                    alert("No se encontraron bebidas en esta categoría, inténtelo de nuevo");
                }
            } else {
                alert("Error al filtrar por categoría, inténtelo de nuevo");
            }
        } catch (error) {
            console.log(error);
        }
    }
}
