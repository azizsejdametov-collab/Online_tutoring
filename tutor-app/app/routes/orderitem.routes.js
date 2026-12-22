const express = require("express");
const router = express.Router();
const orderitemController = require("../controllers/orderitem.controller.js");

/**
 * @openapi
 * tags:
 *   name: OrderItems
 *   description: Управление позициями заказов (занятия с репетитором)
 */

/**
 * @openapi
 * /api/orderitems:
 *   get:
 *     tags: [OrderItems]
 *     summary: Получить список всех позиций заказов
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [OrderItems]
 *     summary: Создать позицию заказа
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OrderItemInput'
 *     responses:
 *       201:
 *         description: Позиция создана
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [OrderItems]
 *     summary: Удалить все позиции заказов
 *     responses:
 *       200:
 *         description: Все позиции удалены
 */
router.get("/", orderitemController.findAll);
router.post("/", orderitemController.create);
router.delete("/", orderitemController.deleteAll);

/**
 * @openapi
 * /api/orderitems/{id}:
 *   get:
 *     tags: [OrderItems]
 *     summary: Получить позицию заказа по идентификатору
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Позиция найдена
 *       404:
 *         description: Позиция не найдена
 *   put:
 *     tags: [OrderItems]
 *     summary: Обновить позицию заказа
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
 *             $ref: '#/components/schemas/OrderItemInput'
 *     responses:
 *       200:
 *         description: Позиция обновлена
 *       404:
 *         description: Позиция не найдена
 *   delete:
 *     tags: [OrderItems]
 *     summary: Удалить позицию заказа
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Позиция удалена
 *       404:
 *         description: Позиция не найдена
 */
router.get("/:id", orderitemController.findOne);
router.put("/:id", orderitemController.update);
router.delete("/:id", orderitemController.delete);

module.exports = router;
