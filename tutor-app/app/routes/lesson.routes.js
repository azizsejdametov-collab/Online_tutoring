const express = require("express");
const router = express.Router();
const lessonController = require("../controllers/lesson.controller.js");

/**
 * @openapi
 * tags:
 *   name: Lessons
 *   description: Управление занятиями (бронирование слотов учениками)
 */

/**
 * @openapi
 * /api/lessons:
 *   get:
 *     tags: [Lessons]
 *     summary: Получить список всех занятий
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [Lessons]
 *     summary: Создать занятие
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LessonInput'
 *     responses:
 *       201:
 *         description: Занятие создано
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [Lessons]
 *     summary: Удалить все занятия
 *     responses:
 *       200:
 *         description: Все занятия удалены
 */
router.get("/", lessonController.findAll);
router.post("/", lessonController.create);
router.delete("/", lessonController.deleteAll);

/**
 * @openapi
 * /api/lessons/student/{studentId}:
 *   get:
 *     tags: [Lessons]
 *     summary: "Raw-запрос: занятия ученика с названием предмета и именем репетитора"
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Список занятий ученика
 */
router.get("/student/:studentId", lessonController.getByStudent);

/**
 * @openapi
 * /api/lessons/{id}:
 *   get:
 *     tags: [Lessons]
 *     summary: Получить занятие по идентификатору
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Занятие найдено
 *       404:
 *         description: Занятие не найдено
 *   put:
 *     tags: [Lessons]
 *     summary: Обновить занятие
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
 *             $ref: '#/components/schemas/LessonInput'
 *     responses:
 *       200:
 *         description: Занятие обновлено
 *       404:
 *         description: Занятие не найдено
 *   delete:
 *     tags: [Lessons]
 *     summary: Удалить занятие
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Занятие удалено
 *       404:
 *         description: Занятие не найдено
 */
router.get("/:id", lessonController.findOne);
router.put("/:id", lessonController.update);
router.delete("/:id", lessonController.delete);

module.exports = router;
