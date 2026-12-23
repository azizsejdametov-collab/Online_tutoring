const express = require("express");
const router = express.Router();
const scheduleController = require("../controllers/schedule.controller.js");

/**
 * @openapi
 * tags:
 *   name: Schedules
 *   description: Слоты расписания репетиторов
 */

/**
 * @openapi
 * /api/schedules:
 *   get:
 *     tags: [Schedules]
 *     summary: Получить список всех слотов расписания
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [Schedules]
 *     summary: Создать слот расписания
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ScheduleInput'
 *     responses:
 *       201:
 *         description: Слот создан
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [Schedules]
 *     summary: Удалить все слоты расписания
 *     responses:
 *       200:
 *         description: Все слоты удалены
 */
router.get("/", scheduleController.findAll);
router.post("/", scheduleController.create);
router.delete("/", scheduleController.deleteAll);

/**
 * @openapi
 * /api/schedules/{id}:
 *   get:
 *     tags: [Schedules]
 *     summary: Получить слот расписания по идентификатору
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Слот найден
 *       404:
 *         description: Слот не найден
 *   put:
 *     tags: [Schedules]
 *     summary: Обновить слот расписания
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
 *             $ref: '#/components/schemas/ScheduleInput'
 *     responses:
 *       200:
 *         description: Слот обновлён
 *       404:
 *         description: Слот не найден
 *   delete:
 *     tags: [Schedules]
 *     summary: Удалить слот расписания
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Слот удалён
 *       404:
 *         description: Слот не найден
 */
router.get("/:id", scheduleController.findOne);
router.put("/:id", scheduleController.update);
router.delete("/:id", scheduleController.delete);

/**
 * @openapi
 * /api/schedules/tutor/{tutorId}/free:
 *   get:
 *     tags: [Schedules]
 *     summary: "Raw-запрос: свободные слоты репетитора"
 *     parameters:
 *       - in: path
 *         name: tutorId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Список свободных слотов
 */
router.get("/tutor/:tutorId/free", scheduleController.getFreeSlots);

module.exports = router;
