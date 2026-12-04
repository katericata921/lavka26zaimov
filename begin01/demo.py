class Car:
    def __init__(self):
        # Инициализиране на атрибути със стойности по подразбиране
        self.color = ""
        self.doors_count = 0
        self.engine = ""
        self.year = 0

    # Методи за въвеждане на данни
    def set_color(self, color):
        self.color = color

    def set_doors_count(self, doors_count):
        self.doors_count = doors_count

    def set_engine(self, engine):
        self.engine = engine

    def set_year(self, year):
        self.year = year

    # Метод за извеждане на обща информация
    def print_general_info(self):
        print(f"Кола: Цвят - {self.color}, Брой врати - {self.doors_count}, Двигател - {self.engine}, Година - {self.year}")


# Създаване на обект (инстанция) от клас Car
my_car = Car()

# Извикване на методите
my_car.set_color("Червен")
my_car.set_doors_count(5)
my_car.set_engine("1.8 Hybrid")
my_car.set_year(2024)

# Извеждане на информацията
my_car.print_general_info()
