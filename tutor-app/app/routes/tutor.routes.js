const express = require("express");
const router = express.Router();
const tutorController = require("../controllers/tutor.controller.js");

/**
 * @openapi
 * tags:
 *   name: Tutors
 *   description: Управление репетиторами
 */

/**
 * @openapi
 * /api/tutors:
 *   get:
 *     tags: [Tutors]
 *     summary: Получить список всех репетиторов
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [Tutors]
 *     summary: Создать репетитора
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TutorInput'
 *     responses:
 *       201:
 *         description: Репетитор создан
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [Tutors]
 *     summary: Удалить всех репетиторов
 *     responses:
 *       200:
 *         description: Все репетиторы удалены
 */
router.get("/", tutorController.findAll);
router.post("/", tutorController.create);
router.delete("/", tutorController.deleteAll);

/**
 * @openapi
 * /api/tutors/{id}:
 *   get:
 *     tags: [Tutors]
 *     summary: Получить репетитора по идентификатору
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Репетитор найден
 *       404:
 *         description: Репетитор не найден
 *   put:
 *     tags: [Tutors]
 *     summary: Обновить репетитора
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
 *             $ref: '#/components/schemas/TutorInput'
 *     responses:
 *       200:
 *         description: Репетитор обновлён
 *       404:
 *         description: Репетитор не найден
 *   delete:
 *     tags: [Tutors]
 *     summary: Удалить репетитора
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Репетитор удалён
 *       404:
 *         description: Репетитор не найден
 */
router.get("/:id", tutorController.findOne);
router.put("/:id", tutorController.update);
router.delete("/:id", tutorController.delete);

/**
 * @openapi
 * /api/tutors/{id}/subjectname:
 *   get:
 *     tags: [Tutors]
 *     summary: "Raw-запрос: получить название предмета репетитора"
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Название предмета
 */
router.get("/:id/subjectname", tutorController.getSubjectName);

/**
 * @openapi
 * /api/tutors/{id}/subject:
 *   get:
 *     tags: [Tutors]
 *     summary: Raw-запрос с маппингом на модель Subject
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Объект предмета
 */
router.get("/:id/subject", tutorController.getSubject);

/**
 * @openapi
 * /api/tutors/{id}/orders:
 *   get:
 *     tags: [Tutors]
 *     summary: "Raw-запрос: заказы репетитора"
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Список заказов
 */
router.get("/:id/orders", tutorController.getOrders);

/**
 * @openapi
 * /api/tutors/{id}/statistics:
 *   get:
 *     tags: [Tutors]
 *     summary: "Raw-запрос: статистика репетитора (заказы, уроки, выручка)"
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Агрегированная статистика
 */
router.get("/:id/statistics", tutorController.getStatistics);

module.exports = router;
