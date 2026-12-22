const express = require("express");
const router = express.Router();
const subjectController = require("../controllers/subject.controller.js");

/**
 * @openapi
 * tags:
 *   name: Subjects
 *   description: Управление предметами (иерархические категории)
 */

/**
 * @openapi
 * /api/subjects:
 *   get:
 *     tags: [Subjects]
 *     summary: Получить список всех предметов
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [Subjects]
 *     summary: Создать предмет
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SubjectInput'
 *     responses:
 *       201:
 *         description: Предмет создан
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [Subjects]
 *     summary: Удалить все предметы
 *     responses:
 *       200:
 *         description: Все предметы удалены
 */
router.get("/", subjectController.findAll);
router.post("/", subjectController.create);
router.delete("/", subjectController.deleteAll);

/**
 * @openapi
 * /api/subjects/{id}:
 *   get:
 *     tags: [Subjects]
 *     summary: Получить предмет по идентификатору
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Предмет найден
 *       404:
 *         description: Предмет не найден
 *   put:
 *     tags: [Subjects]
 *     summary: Обновить предмет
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
 *             $ref: '#/components/schemas/SubjectInput'
 *     responses:
 *       200:
 *         description: Предмет обновлён
 *       404:
 *         description: Предмет не найден
 *   delete:
 *     tags: [Subjects]
 *     summary: Удалить предмет
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Предмет удалён
 *       404:
 *         description: Предмет не найден
 */
router.get("/:id", subjectController.findOne);
router.put("/:id", subjectController.update);
router.delete("/:id", subjectController.delete);

/**
 * @openapi
 * /api/subjects/{id}/tutors:
 *   get:
 *     tags: [Subjects]
 *     summary: "Raw-запрос: получить репетиторов предмета"
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Список репетиторов
 */
router.get("/:id/tutors", subjectController.getTutors);

module.exports = router;
