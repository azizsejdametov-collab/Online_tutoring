const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/review.controller.js");

/**
 * @openapi
 * tags:
 *   name: Reviews
 *   description: Отзывы учеников о репетиторах
 */

/**
 * @openapi
 * /api/reviews:
 *   get:
 *     tags: [Reviews]
 *     summary: Получить список всех отзывов
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [Reviews]
 *     summary: Создать отзыв
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ReviewInput'
 *     responses:
 *       201:
 *         description: Отзыв создан
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [Reviews]
 *     summary: Удалить все отзывы
 *     responses:
 *       200:
 *         description: Все отзывы удалены
 */
router.get("/", reviewController.findAll);
router.post("/", reviewController.create);
router.delete("/", reviewController.deleteAll);

/**
 * @openapi
 * /api/reviews/tutor/{tutorId}/rating:
 *   get:
 *     tags: [Reviews]
 *     summary: "Raw-запрос: средняя оценка и количество отзывов репетитора"
 *     parameters:
 *       - in: path
 *         name: tutorId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Средняя оценка и число отзывов
 */
router.get("/tutor/:tutorId/rating", reviewController.getTutorRating);

/**
 * @openapi
 * /api/reviews/{id}:
 *   get:
 *     tags: [Reviews]
 *     summary: Получить отзыв по идентификатору
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Отзыв найден
 *       404:
 *         description: Отзыв не найден
 *   put:
 *     tags: [Reviews]
 *     summary: Обновить отзыв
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
 *             $ref: '#/components/schemas/ReviewInput'
 *     responses:
 *       200:
 *         description: Отзыв обновлён
 *       404:
 *         description: Отзыв не найден
 *   delete:
 *     tags: [Reviews]
 *     summary: Удалить отзыв
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Отзыв удалён
 *       404:
 *         description: Отзыв не найден
 */
router.get("/:id", reviewController.findOne);
router.put("/:id", reviewController.update);
router.delete("/:id", reviewController.delete);

module.exports = router;
