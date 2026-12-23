const express = require("express");
const router = express.Router();
const tutorprofileController = require("../controllers/tutorprofile.controller.js");

/**
 * @openapi
 * tags:
 *   name: TutorProfiles
 *   description: Управление профилями репетиторов
 */

/**
 * @openapi
 * /api/tutorprofiles:
 *   get:
 *     tags: [TutorProfiles]
 *     summary: Получить список всех профилей репетиторов
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [TutorProfiles]
 *     summary: Создать профиль репетитора
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TutorProfileInput'
 *     responses:
 *       201:
 *         description: Профиль создан
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [TutorProfiles]
 *     summary: Удалить все профили репетиторов
 *     responses:
 *       200:
 *         description: Все профили удалены
 */
router.get("/", tutorprofileController.findAll);
router.post("/", tutorprofileController.create);
router.delete("/", tutorprofileController.deleteAll);

/**
 * @openapi
 * /api/tutorprofiles/{id}:
 *   get:
 *     tags: [TutorProfiles]
 *     summary: Получить профиль репетитора по идентификатору
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Профиль найден
 *       404:
 *         description: Профиль не найден
 *   put:
 *     tags: [TutorProfiles]
 *     summary: Обновить профиль репетитора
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
 *             $ref: '#/components/schemas/TutorProfileInput'
 *     responses:
 *       200:
 *         description: Профиль обновлён
 *       404:
 *         description: Профиль не найден
 *   delete:
 *     tags: [TutorProfiles]
 *     summary: Удалить профиль репетитора
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Профиль удалён
 *       404:
 *         description: Профиль не найден
 */
router.get("/:id", tutorprofileController.findOne);
router.put("/:id", tutorprofileController.update);
router.delete("/:id", tutorprofileController.delete);

module.exports = router;
