const express = require("express");
const router = express.Router();
const tutorsubjectController = require("../controllers/tutorsubject.controller.js");

/**
 * @openapi
 * tags:
 *   name: TutorSubjects
 *   description: Предметы репетитора (связь многие-ко-многим)
 */

/**
 * @openapi
 * /api/tutorsubjects:
 *   get:
 *     tags: [TutorSubjects]
 *     summary: Получить список всех связей репетитор-предмет
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [TutorSubjects]
 *     summary: Добавить предмет репетитору
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TutorSubjectInput'
 *     responses:
 *       201:
 *         description: Связь создана
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [TutorSubjects]
 *     summary: Удалить все связи репетитор-предмет
 *     responses:
 *       200:
 *         description: Все связи удалены
 */
router.get("/", tutorsubjectController.findAll);
router.post("/", tutorsubjectController.create);
router.delete("/", tutorsubjectController.deleteAll);

/**
 * @openapi
 * /api/tutorsubjects/{id}:
 *   get:
 *     tags: [TutorSubjects]
 *     summary: Получить связь по идентификатору
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Связь найдена
 *       404:
 *         description: Связь не найдена
 *   put:
 *     tags: [TutorSubjects]
 *     summary: Обновить связь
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
 *             $ref: '#/components/schemas/TutorSubjectInput'
 *     responses:
 *       200:
 *         description: Связь обновлена
 *       404:
 *         description: Связь не найдена
 *   delete:
 *     tags: [TutorSubjects]
 *     summary: Удалить связь
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Связь удалена
 *       404:
 *         description: Связь не найдена
 */
router.get("/:id", tutorsubjectController.findOne);
router.put("/:id", tutorsubjectController.update);
router.delete("/:id", tutorsubjectController.delete);

module.exports = router;
