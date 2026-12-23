const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller.js");

/**
 * @openapi
 * tags:
 *   name: Users
 *   description: Управление пользователями (ученики и репетиторы)
 */

/**
 * @openapi
 * /api/users:
 *   get:
 *     tags: [Users]
 *     summary: Получить список всех пользователей
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [Users]
 *     summary: Создать пользователя
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       201:
 *         description: Пользователь создан
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [Users]
 *     summary: Удалить всех пользователей
 *     responses:
 *       200:
 *         description: Все пользователи удалены
 */
router.get("/", userController.findAll);
router.post("/", userController.create);
router.delete("/", userController.deleteAll);

/**
 * @openapi
 * /api/users/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Получить пользователя по идентификатору
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Пользователь найден
 *       404:
 *         description: Пользователь не найден
 *   put:
 *     tags: [Users]
 *     summary: Обновить пользователя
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
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       200:
 *         description: Пользователь обновлён
 *       404:
 *         description: Пользователь не найден
 *   delete:
 *     tags: [Users]
 *     summary: Удалить пользователя
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Пользователь удалён
 *       404:
 *         description: Пользователь не найден
 */
router.get("/:id", userController.findOne);
router.put("/:id", userController.update);
router.delete("/:id", userController.delete);

module.exports = router;
