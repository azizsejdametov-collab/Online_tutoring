const express = require("express");
const router = express.Router();
const pricelistitemController = require("../controllers/pricelistitem.controller.js");

/**
 * @openapi
 * tags:
 *   name: PriceListItems
 *   description: Управление позициями прайс-листов (цены репетиторов)
 */

/**
 * @openapi
 * /api/pricelistitems:
 *   get:
 *     tags: [PriceListItems]
 *     summary: Получить список всех позиций прайс-листов
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [PriceListItems]
 *     summary: Создать позицию прайс-листа
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PriceListItemInput'
 *     responses:
 *       201:
 *         description: Позиция создана
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [PriceListItems]
 *     summary: Удалить все позиции прайс-листов
 *     responses:
 *       200:
 *         description: Все позиции удалены
 */
router.get("/", pricelistitemController.findAll);
router.post("/", pricelistitemController.create);
router.delete("/", pricelistitemController.deleteAll);

/**
 * @openapi
 * /api/pricelistitems/{id}:
 *   get:
 *     tags: [PriceListItems]
 *     summary: Получить позицию прайс-листа по идентификатору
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
 *     tags: [PriceListItems]
 *     summary: Обновить позицию прайс-листа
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
 *             $ref: '#/components/schemas/PriceListItemInput'
 *     responses:
 *       200:
 *         description: Позиция обновлена
 *       404:
 *         description: Позиция не найдена
 *   delete:
 *     tags: [PriceListItems]
 *     summary: Удалить позицию прайс-листа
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
router.get("/:id", pricelistitemController.findOne);
router.put("/:id", pricelistitemController.update);
router.delete("/:id", pricelistitemController.delete);

module.exports = router;
