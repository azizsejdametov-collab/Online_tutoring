const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/payment.controller.js");

/**
 * @openapi
 * tags:
 *   name: Payments
 *   description: Оплаты занятий
 */

/**
 * @openapi
 * /api/payments:
 *   get:
 *     tags: [Payments]
 *     summary: Получить список всех оплат
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [Payments]
 *     summary: Создать оплату
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PaymentInput'
 *     responses:
 *       201:
 *         description: Оплата создана
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [Payments]
 *     summary: Удалить все оплаты
 *     responses:
 *       200:
 *         description: Все оплаты удалены
 */
router.get("/", paymentController.findAll);
router.post("/", paymentController.create);
router.delete("/", paymentController.deleteAll);

/**
 * @openapi
 * /api/payments/student/{studentId}/summary:
 *   get:
 *     tags: [Payments]
 *     summary: "Raw-запрос: сводка оплат ученика"
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Сводка оплат
 */
router.get("/student/:studentId/summary", paymentController.getSummary);

/**
 * @openapi
 * /api/payments/{id}:
 *   get:
 *     tags: [Payments]
 *     summary: Получить оплату по идентификатору
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Оплата найдена
 *       404:
 *         description: Оплата не найдена
 *   put:
 *     tags: [Payments]
 *     summary: Обновить оплату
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
 *             $ref: '#/components/schemas/PaymentInput'
 *     responses:
 *       200:
 *         description: Оплата обновлена
 *       404:
 *         description: Оплата не найдена
 *   delete:
 *     tags: [Payments]
 *     summary: Удалить оплату
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Оплата удалена
 *       404:
 *         description: Оплата не найдена
 */
router.get("/:id", paymentController.findOne);
router.put("/:id", paymentController.update);
router.delete("/:id", paymentController.delete);

module.exports = router;
