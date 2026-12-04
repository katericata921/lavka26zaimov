using System;

class Car
{
    // Полета (Fields)
    private string color;
    private int doorsCount;
    private string engine;
    private int year;

    // Методи за въвеждане на данни (Setters)
    public void SetColor(string color)
    {
        this.color = color;
    }

    public void SetDoorsCount(int doorsCount)
    {
        this.doorsCount = doorsCount;
    }

    public void SetEngine(string engine)
    {
        this.engine = engine;
    }

    public void SetYear(int year)
    {
        this.year = year;
    }

    // Метод за извеждане на обща информация
    public void PrintGeneralInfo()
    {
        Console.WriteLine($"Кола: Цвят - {color}, Брой врати - {doorsCount}, Двигател - {engine}, Година - {year}");
    }
}

class Program
{
    static void Main()
    {
        // Създаване на обект от клас Car
        Car myCar = new Car();

        // Извикване на методите
        myCar.SetColor("Черен");
        myCar.SetDoorsCount(4);
        myCar.SetEngine("2.0 TDI");
        myCar.SetYear(2022);

        // Извеждане на информацията
        myCar.PrintGeneralInfo();
    }
}
