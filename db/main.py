
import sqlite3

# Свързване с базата данни
conn = sqlite3.connect("database.db")
cursor = conn.cursor()

# Създаване на таблица
cursor.execute("""
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE,
    age INTEGER
)
""")

conn.commit()


# Добавяне на запис
def add_user(name, email, age):
    try:
        cursor.execute(
            "INSERT INTO users (name, email, age) VALUES (?, ?, ?)",
            (name, email, age)
        )
        conn.commit()
        print("Потребителят е добавен успешно!")
    except sqlite3.Error as e:
        print("Грешка:", e)


# Показване на всички записи
def show_users():
    cursor.execute("SELECT * FROM users")
    for user in cursor.fetchall():
        print(user)


# Търсене по ID
def search_user(user_id):
    cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))
    print(cursor.fetchone())


# Редактиране на запис
def update_user(user_id, name, email, age):
    cursor.execute("""
        UPDATE users
        SET name = ?, email = ?, age = ?
        WHERE id = ?
    """, (name, email, age, user_id))
    conn.commit()
    print("Записът е обновен!")


# Изтриване на запис
def delete_user(user_id):
    cursor.execute("DELETE FROM users WHERE id = ?", (user_id,))
    conn.commit()
    print("Записът е изтрит!")


# Главно меню
while True:
    print("""
    ===== SQLITE3 MANAGER =====
    1. Добавяне на потребител
    2. Показване на потребителите
    3. Търсене по ID
    4. Редактиране
    5. Изтриване
    0. Изход
    """)

    choice = input("Избери действие: ")

    if choice == "1":
        name = input("Име: ")
        email = input("Имейл: ")
        age = int(input("Възраст: "))
        add_user(name, email, age)

    elif choice == "2":
        show_users()

    elif choice == "3":
        user_id = int(input("ID: "))
        search_user(user_id)

    elif choice == "4":
        user_id = int(input("ID: "))
        name = input("Ново име: ")
        email = input("Нов имейл: ")
        age = int(input("Нова възраст: "))
        update_user(user_id, name, email, age)

    elif choice == "5":
        user_id = int(input("ID: "))
        delete_user(user_id)

    elif choice == "0":
        break

    else:
        print("Невалиден избор!")

conn.close()
