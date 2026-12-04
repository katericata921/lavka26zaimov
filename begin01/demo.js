class Car {
    constructor() {
        // Свойства на класа
        this.color = "";
        this.doorsCount = 0;
        this.engine = "";
        this.year = 0;
    }

    // Методи за въвеждане на данни
    setColor(color) {
        this.color = color;
    }

    setDoorsCount(doorsCount) {
        this.doorsCount = doorsCount;
    }

    setEngine(engine) {
        this.engine = engine;
    }

    setYear(year) {
        this.year = year;
    }

    // Метод за извеждане на обща информация
    printGeneralInfo() {
        console.log(`Кола: Цвят - ${this.color}, Брой врати - ${this.doorsCount}, Двигател - ${this.engine}, Година - ${this.year}`);
    }
}

// Създаване на обект от клас Car
const myCar = new Car();

// Извикване на методите
myCar.setColor("Син");
myCar.setDoorsCount(2);
myCar.setEngine("3.0 Бензин");
myCar.setYear(2021);

// Извеждане на информацията
myCar.printGeneralInfo();
