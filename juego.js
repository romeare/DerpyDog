class Juego extends Phaser.Scene {

constructor(){
    super("Juego");
}

create(){

    // pantalla 
    this.ancho = this.scale.width;
    this.alto = this.scale.height; 

    // fondo
   this.fondo = this.add.tileSprite(
    this.ancho / 2,
    this.alto / 2,
    this.ancho,
    this.alto,
    "fondo_big"
);

    // piso
    this.suelo = this.add.tileSprite(
    this.ancho / 2,
    this.alto - 0.5,   // posición abajo (ajústalo si quieres)
    this.ancho,
    100,              // altura del piso
    "clouds");
    this.suelo.setDepth(10); // para que esta encima de todo
   
   //tamano del sprite
    this.dog = this.physics.add.sprite(100, this.alto/2, "dog") .setScale(0.50);

   // gravedad y volar
   this.dog.play("volar");
   this.dog.body.gravity.y = 900;

   this.sonidoBark = this.sound.add("bark", {
    volume: 0.5}); // sonido de ladrar

    // musica de fondo
    this.bgMusic = this.sound.add("bgMusic", {
    loop: true,
    volume: 0.5
});

this.bgMusic.play();

    // hitbox dog
    this.dog.body.setSize(this.dog.width * 0.6, this.dog.height * 0.6);

    //tubos , grupo creado
    this.pipes = this.physics.add.group();

    // puntuaje
    this.puntos = 0;
    this.textoPuntos = this.add.text(20,20,"0",{
        fontSize:"40px",
        fill:"#fff5c6",
        fontStyle: "bold",
        stroke: "#ff82a6",
        strokeThickness: 6
    });

    // controles
    this.input.on("pointerdown", this.saltar, this);
    this.input.keyboard.on("keydown-SPACE", this.saltar, this);

    // genera tubos
    this.time.addEvent({
        delay: 2500, // aumente/disminuye el tiempo de creacion de tubos
        callback:this.crearTubos,
        callbackScope:this,
        loop:true
    });

    // collisiones
    this.physics.add.collider(this.dog,this.pipes,this.gameOver,null,this);

    // hitbox
    this.debugGraphics = this.add.graphics();
    this.physics.world.createDebugGraphic();

}

update(){

    this.verificarCaida();
    this.verificarPuntos();
    this.fondo.tilePositionX += 2;
    this.suelo.tilePositionX += 4;
    this.dog.x = 100;

}

// salto
saltar(){
    this.dog.setVelocityY(-350);
}

// verificar caida
verificarCaida(){

    if(this.dog.y > this.alto){
        this.gameOver();
    }

}


// contador puntos
verificarPuntos(){

    this.pipes.getChildren().forEach(pipe=>{

        if(pipe.getData("tipo") == "arriba"){

            if(pipe.x < this.dog.x && !pipe.getData("pasado")){

                pipe.setData("pasado",true);
                this.puntos++;
                this.textoPuntos.setText(this.puntos);

                this.sonidoBark.play({ volume: 0.5 });
            }
        }
    });
    this.debugGraphics.clear();
    this.physics.world.drawDebug = false;
}

//  tubos creado
crearTubos(){

    let espacio = 200; //Aumenta o disminuye el espacio entre los tubos
    let posicion = Phaser.Math.Between(this.alto * 0.3, this.alto * 0.7);

    // tubo arriba
    let arriba = this.pipes.create(this.ancho, posicion-espacio,"pipe");

    arriba.setOrigin(0,1);
    arriba.body.allowGravity = false;
    arriba.setVelocityX(-200);

    arriba.setData("tipo","arriba");
    arriba.setData("pasado",false);


    // ajusta el tamaño de la colision tubo arriba
    arriba.body.setSize(arriba.width * 0.8, arriba.height);
    arriba.body.setOffset(arriba.width * 0.10, 0);




    // tubo abajo
    let abajo = this.pipes.create(this.ancho,posicion,"pipe");

    abajo.setOrigin(0,0);
    abajo.body.allowGravity = false;
    abajo.setVelocityX(-200);

    abajo.setData("tipo","abajo");

    
    // ajusta el tamaño de la colision tubo abajo
    abajo.body.setSize(abajo.width * 0.8, abajo.height);
    abajo.body.setOffset(abajo.width * 0.10, 0);

    this.pipes.getChildren().forEach(pipe=>{
        if(pipe.x < -100){
            pipe.destroy();
        }
    });
}

// gameover scene
gameOver(){
        this.sound.stopByKey("bgMusic"); 
        this.scene.start("GameOver",{puntos:this.puntos});
    }
}