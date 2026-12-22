const express = require("express");
const router = express.Router();
const orderController = require("../controllers/order.controller.js");

/**
 * @openapi
 * tags:
 *   name: Orders
 *   description: Управление заказами на обучение
 */

/**
 * @openapi
 * /api/orders:
 *   get:
 *     tags: [Orders]
 *     summary: Получить список всех заказов
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [Orders]
 *     summary: Создать заказ
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OrderInput'
 *     responses:
 *       201:
 *         description: Заказ создан
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [Orders]
 *     summary: Удалить все заказы
 *     responses:
 *       200:
 *         description: Все заказы удалены
 */
router.get("/", orderController.findAll);
router.post("/", orderController.create);
router.delete("/", orderController.deleteAll);

/**
 * @openapi
 * /api/orders/{id}:
 *   get:
 *     tags: [Orders]
 *     summary: Получить заказ по идентификатору
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Заказ найден
 *       404:
 *         description: Заказ не найден
 *   put:
 *     tags: [Orders]
 *     summary: Обновить заказ
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OrderInput'
 *     responses:
 *       200:
 *         description: Заказ обновлён
 *       404:
 *         description: Заказ не найден
 *   delete:
 *     tags: [Orders]
 *     summary: Удалить заказ
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Заказ удалён
 *       404:
 *         description: Заказ не найден
 */
router.get("/:id", orderController.findOne);
router.put("/:id", orderController.update);
router.delete("/:id", orderController.delete);

/**
 * @openapi
 * /api/orders/{id}/summary:
 *   get:
 *     tags: [Orders]
 *     summary: "Raw-запрос: сводка заказа (позиции, уроки, сумма)"
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Сводка заказа
 */
router.get("/:id/summary", orderController.getSummary);

module.exports = router;
