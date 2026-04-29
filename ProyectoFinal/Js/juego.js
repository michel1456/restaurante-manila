class juego {

    constructor() {

       

        this.card1 = null;
        this.card2 = null;

        this.imagenes = [16, 7, 102, 103, 3, 8];
        this.ordenarimagenes = [];
        this.cards = Array.from( document.querySelectorAll(".tablerojuego figure") );

        this.maxPairNumber = this.imagenes.length;

        this.IniciarJuego();

    }

    IniciarJuego() {

        this.foundPairs = 0;
        this.Nuevoorden();
        this.ImagenesCartas();
        this.cartasabiertas();

    }

    Nuevoorden() {

        this.ordenarimagenes= this.imagenes.concat(this.imagenes);
        this.ordenarimagenes.sort( () => Math.random() - 0.5 );

    }

    ImagenesCartas() {

        for (const key in this.cards) {
            
            const card = this.cards[key];
            const image = this.ordenarimagenes[key];
            const imgLabel = card.children[1].children[0];

            card.dataset.image = image;
            imgLabel.src = `../Img/${image}.jpg`;

        }

    }

    cartasabiertas() {

        this.cards.forEach(card => card.classList.add("opened"));

        setTimeout(() => {
            this.cerrarcartas();
        }, 1000);

    }

    cerrarcartas() {

        this.cards.forEach(card => card.classList.remove("opened"));
        this.eventoclick();
        this.canPlay = true;

    }

    eventoclick() {

        this.cards.forEach(_this => _this.addEventListener("click", this.voltearcartas.bind(this)));

    }

    clickremovido() {

        this.cards.forEach(_this => _this.removeEventListener("click", this.voltearcartas));

    }

    voltearcartas(e) {

        const clickedCard = e.target;

        if (this.canPlay && !clickedCard.classList.contains("opened")) {
            
            clickedCard.classList.add("opened");
            this.revisarparejas( clickedCard.dataset.image );

        }

    }

    revisarparejas(image) {

        if (!this.card1) this.card1 = image;
        else this.card2 = image;

        if (this.card1 && this.card2) {
            
            if (this.card1 == this.card2) {

                this.canPlay = false;
                setTimeout(this.Quiengana.bind(this), 300)
                
            }
            else {

                this.canPlay = false;
                setTimeout(this.reiniciocartasabiertas.bind(this), 800)

            }

        }

    }

    reiniciocartasabiertas() {
        
        const firstOpened = document.querySelector(`.tablerojuego figure.opened[data-image='${this.card1}']`);
        const secondOpened = document.querySelector(`.tablerojuego figure.opened[data-image='${this.card2}']`);

        firstOpened.classList.remove("opened");
        secondOpened.classList.remove("opened");

        this.card1 = null;
        this.card2 = null;

        this.canPlay = true;

    }

    Quiengana() {

        this.foundPairs++;

        this.card1 = null;
        this.card2 = null;
        this.canPlay = true;

        if (this.maxPairNumber == this.foundPairs) {

            alert("¡GANASTE!");
            this.reiniciarjuego();
            
        }

    }

    reiniciarjuego() {

        this.clickremovido();
        this.cards.forEach(card => card.classList.remove("opened"));

        setTimeout(this.IniciarJuego.bind(this), 1000);

    }

}

document.addEventListener("DOMContentLoaded", () => {

    new juego();

});