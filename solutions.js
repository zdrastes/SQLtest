// solutions.js - Эталонные решения заданий
// Файл загружается лениво (только по запросу) и используется:
//  - для показа решения преподавателю (после авторизации);
//  - генератором tools/generate-expected.js для расчёта эталонных результатов.
//
// ВАЖНО: это статический сайт, поэтому от технически подкованного студента
// клиентские файлы защитить нельзя. Автопроверка убирает саму необходимость
// смотреть решения. Для настоящей защиты нужен серверный бэкенд.

(function () {
    'use strict';

    window.SQLTEST_SOLUTIONS = {
    "variant1": {
        "1": "SELECT name, brand, price FROM goods WHERE price > 10000;",
        "2": "SELECT name, price FROM goods WHERE brand IN ('Xiaomi','Samsung') AND price BETWEEN 10000 AND 40000;",
        "3": "SELECT name, price FROM goods ORDER BY price DESC, id ASC LIMIT 3;",
        "4": "SELECT COUNT(*) FROM goods WHERE brand = 'Adidas';",
        "5": "SELECT warehouse_id, SUM(quantity) FROM stock GROUP BY warehouse_id HAVING SUM(quantity) > 10;",
        "6": "SELECT g.name, g.brand, g.price FROM goods g JOIN types t ON t.id = g.type_id WHERE t.name = 'Обувь';",
        "7": "SELECT name, price FROM goods WHERE price > (SELECT AVG(price) FROM goods);",
        "8": "UPDATE goods SET price = price * 1.1 WHERE brand = 'Xiaomi' AND price < 20000;",
        "9": "DELETE FROM stock WHERE quantity = 0;",
        "10": "INSERT INTO warehouses (id, name, address) VALUES (1402, 'Люблино', 'Люблинская улица, 40');"
    },
    "variant2": {
        "1": "SELECT full_name, position, salary FROM employees WHERE salary > 80000;",
        "2": "SELECT full_name, salary FROM employees WHERE department_id IN (2,4) AND salary BETWEEN 50000 AND 100000;",
        "3": "SELECT name, budget FROM projects ORDER BY budget DESC, id ASC LIMIT 3;",
        "4": "SELECT AVG(salary) FROM employees;",
        "5": "SELECT employee_id, SUM(hours_worked) FROM employee_projects GROUP BY employee_id HAVING SUM(hours_worked) > 100;",
        "6": "SELECT e.full_name, d.name FROM employees e JOIN departments d ON d.id = e.department_id;",
        "7": "SELECT full_name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);",
        "8": "UPDATE employees SET salary = salary * 1.1 WHERE department_id = 2 AND salary < 100000;",
        "9": "DELETE FROM employee_projects WHERE hours_worked = 0;",
        "10": "INSERT INTO projects (id, name, client, budget, status) VALUES (5009, 'Портал обучения', 'ООО Мебельстрой', 450000, 'planning');"
    },
    "variant3": {
        "1": "SELECT full_name, faculty, scholarship FROM students WHERE year_of_study = 2;",
        "2": "SELECT full_name, scholarship FROM students WHERE faculty IN ('Информатика','Математика') AND scholarship >= 2000;",
        "3": "SELECT full_name, experience_years FROM teachers ORDER BY experience_years DESC, id ASC LIMIT 3;",
        "4": "SELECT COUNT(*) FROM grades WHERE grade = 5;",
        "5": "SELECT course_id, AVG(grade) FROM grades GROUP BY course_id HAVING AVG(grade) >= 4;",
        "6": "SELECT c.course_name, t.full_name FROM courses c JOIN teachers t ON t.id = c.teacher_id;",
        "7": "SELECT full_name, scholarship FROM students WHERE scholarship > (SELECT AVG(scholarship) FROM students);",
        "8": "UPDATE students SET scholarship = scholarship + 300 WHERE year_of_study = 1 AND scholarship < 2000;",
        "9": "DELETE FROM grades WHERE grade < 3;",
        "10": "INSERT INTO courses (id, course_name, teacher_id, credits, semester) VALUES (209, 'Компьютерные сети', 301, 4, 2);"
    },
    "variant4": {
        "1": "SELECT id, total_amount, order_date FROM orders WHERE status = 'доставлен';",
        "2": "SELECT product_name, price FROM products WHERE price BETWEEN 3000 AND 40000 AND stock_quantity > 0;",
        "3": "SELECT product_name, price FROM products ORDER BY price DESC, id ASC LIMIT 3;",
        "4": "SELECT SUM(total_amount) FROM orders WHERE status = 'доставлен';",
        "5": "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id HAVING COUNT(*) >= 2;",
        "6": "SELECT o.id, c.full_name, o.total_amount FROM orders o JOIN customers c ON c.id = o.customer_id;",
        "7": "SELECT product_name, price FROM products WHERE price > (SELECT AVG(price) FROM products);",
        "8": "UPDATE orders SET total_amount = total_amount * 0.9 WHERE status = 'обработка' AND total_amount > 30000;",
        "9": "DELETE FROM products WHERE stock_quantity = 0;",
        "10": "INSERT INTO categories (id, category_name, parent_category_id) VALUES (9, 'Аксессуары', 1);"
    }
};
})();
