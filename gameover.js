class GameOver extends Phaser.Scene{

    constructor(){
        super("GameOver");
    }

create(data){

let ancho = this.scale.width;
let alto = this.scale.height;

this.add.image(ancho / 2, alto / 2,"fondo")
.setDisplaySize(this.scale.width,this.scale.height);

this.add.text(ancho / 2, alto * 0.40,"Sorry, You Lost!",{
    fontFamily: "Luckiest Guy",
    fontSize: "48px",
    color: "#ffffff",
    stroke: "#00d0f4",
    strokeThickness: 8
}).setOrigin(0.5);


this.add.text(ancho / 2, alto * 0.50,"Puntos: " + data.puntos,{ 
    fontSize:"30px",
    fill:"#ffffff",
        fontStyle: "bold",
        stroke: "#00d0f4",
        strokeThickness: 6,
    backgroundColor: "rgba(255, 229, 99, 0.5)"
}).setOrigin(0.5);

this.add.text(ancho / 2, alto * 0.58,"Revive Derpy Dog!",{
    fontSize:"20px",
    fill:"#ffffff",
        fontStyle: "bold",
        stroke: "#ffa4cb",
        strokeThickness: 6,
        backgroundColor: "rgba(255, 255, 255, 0.5)"
}).setOrigin(0.5);

this.input.once("pointerdown",()=>{   
         this.scene.start("Juego");
        });
    }
}