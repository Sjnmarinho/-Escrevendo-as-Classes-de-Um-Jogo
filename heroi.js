// Classe Heroi
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;
        
        // Definindo o tipo de ataque baseado no tipo do herói
        switch(this.tipo.toLowerCase()) {
            case 'mago':
                ataque = 'usou magia';
                break;
            case 'guerreiro':
                ataque = 'usou espada';
                break;
            case 'monge':
                ataque = 'usou artes marciais';
                break;
            case 'ninja':
                ataque = 'usou shuriken';
                break;
            default:
                ataque = 'usou um ataque desconhecido';
        }
        
        // Exibindo a mensagem de ataque
        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

// Exemplos de uso
const heroi1 = new Heroi('Gandalf', 2000, 'mago');
heroi1.atacar(); // o mago atacou usando magia

const heroi2 = new Heroi('Aragorn', 35, 'guerreiro');
heroi2.atacar(); // o guerreiro atacou usando espada

const heroi3 = new Heroi('Bruce Lee', 32, 'monge');
heroi3.atacar(); // o monge atacou usando artes marciais

const heroi4 = new Heroi('Hanzo', 28, 'ninja');
heroi4.atacar(); // o ninja atacou usando shuriken

// Testando com entrada do usuário (simulação)
console.log("\n--- Teste com diferentes heróis ---");

// Array de heróis para demonstração
const herois = [
    new Heroi('Merlin', 150, 'mago'),
    new Heroi('Conan', 30, 'guerreiro'),
    new Heroi('Shaolin', 25, 'monge'),
    new Heroi('Hattori', 40, 'ninja')
];

// Chamando o método atacar para cada herói
herois.forEach(heroi => {
    heroi.atacar();
});