class Inicio extends Phaser.Scene{

constructor(){
super("Inicio");
}

preload(){
    this.load.image("fondo","DerpyFondo.png");
    this.load.image("fondo_big","DerpyFondoBig.png");
    this.load.image("pipe","pipe.png");
    this.load.image("clouds", "Tile.png");

    //musica de fondo
    this.load.audio("bgMusic", "haschen.mp3");
    // sonido de perrito
    this.load.audio("bark", "bark.mp3");

    // spritesheet del perro, dimensiones de cada frame
    this.load.spritesheet("dog","DerpyDog.png",{
    frameWidth: 260,
    frameHeight: 200
});
}

create(){

 // frames del perro
this.anims.create({
    key: "volar",
    frames: this.anims.generateFrameNumbers("dog", {start: 0, end: 4}),
    frameRate: 8,
    repeat: -1
});

// fondo
this.add.image(this.scale.width / 2,this.scale.height / 2 ,"fondo")
.setDisplaySize(this.scale.width,this.scale.height);

//titulo
this.titulo = this.add.text(70, 250, "Derpy Dog", {
    fontFamily: "Luckiest Guy",
    fontSize: "48px",
    color: "#ffffff",
    stroke: "#00d0f4",
    strokeThickness: 8
});

// animacion de titulo
this.tweens.add({
    targets: this.titulo,
    y: this.titulo.y - 20,
    duration: 1000,
    ease: "Sine.easeInOut",
    yoyo: true,
    repeat: -1
});

// boton
    let boton = this.add.text(
        this.scale.width / 2,
        this.scale.height / 2.5 + 80,
        "Play",
            {
                fontSize: "25px",
                color: "#00d0f4",
                backgroundColor: "#00d0f4",
                stroke: "#ffffff",
                fontStyle: "bold",
                strokeThickness: 3,
                padding: { x: 30, y: 10 }
            }
        ).setOrigin(0.5);

        boton.setInteractive();
        boton.on("pointerdown", () => {
            this.scene.start("Juego"); // cambia al juego
        });
    }
}