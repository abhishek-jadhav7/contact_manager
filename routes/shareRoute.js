const express = require("express");
const validateToken = require("../middleware/validateTokenHandler");
const {
  shareContact,
  receiveContacts,
  unshareContact,
  stats,
} = require("../controllers/shareController");

const router = express.Router();

router.post("/share-contact", validateToken, shareContact);

router.get("/shared-contacts", validateToken, receiveContacts);

router.delete("/unshare/:id", validateToken, unshareContact);

router.get("/stats",validateToken,stats)

module.exports = router;


