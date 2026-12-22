const express = require("express");
const router = express.Router();
const pricelistController = require("../controllers/pricelist.controller.js");

/**
 * @openapi
 * tags:
 *   name: PriceLists
 *   description: Управление прайс-листами (тарифами на занятия)
 */

/**
 * @openapi
 * /api/pricelists:
 *   get:
 *     tags: [PriceLists]
 *     summary: Получить список всех прайс-листов
 *     responses:
 *       200:
 *         description: Успешный ответ
 *   post:
 *     tags: [PriceLists]
 *     summary: Создать прайс-лист
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PriceListInput'
 *     responses:
 *       201:
 *         description: Прайс-лист создан
 *       400:
 *         description: Ошибка создания
 *   delete:
 *     tags: [PriceLists]
 *     summary: Удалить все прайс-листы
 *     responses:
 *       200:
 *         description: Все прайс-листы удалены
 */
router.get("/", pricelistController.findAll);
router.post("/", pricelistController.create);
router.delete("/", pricelistController.deleteAll);

/**
 * @openapi
 * /api/pricelists/{id}:
 *   get:
 *     tags: [PriceLists]
 *     summary: Получить прайс-лист по идентификатору
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Прайс-лист найден
 *       404:
 *         description: Прайс-лист не найден
 *   put:
 *     tags: [PriceLists]
 *     summary: Обновить прайс-лист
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
 *             $ref: '#/components/schemas/PriceListInput'
 *     responses:
 *       200:
 *         description: Прайс-лист обновлён
 *       404:
 *         description: Прайс-лист не найден
 *   delete:
 *     tags: [PriceLists]
 *     summary: Удалить прайс-лист
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Прайс-лист удалён
 *       404:
 *         description: Прайс-лист не найден
 */
router.get("/:id", pricelistController.findOne);
router.put("/:id", pricelistController.update);
router.delete("/:id", pricelistController.delete);

/**
 * @openapi
 * /api/pricelists/{id}/minprice:
 *   get:
 *     tags: [PriceLists]
 *     summary: "Raw-запрос: минимальная цена в прайс-листе"
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Минимальная цена
 */
router.get("/:id/minprice", pricelistController.getMinPrice);

/**
 * @openapi
 * /api/pricelists/{id}/items:
 *   get:
 *     tags: [PriceLists]
 *     summary: "Raw-запрос: позиции прайс-листа с названиями репетиторов"
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Список позиций
 */
router.get("/:id/items", pricelistController.getItems);

module.exports = router;
