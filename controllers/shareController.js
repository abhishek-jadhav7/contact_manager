const asyncHandler = require("express-async-handler");
const Share = require("../models/shareContactModel");

//@desc Share contact
//@route POST /api/share/share-contact
//@access private
const shareContact = asyncHandler(async (req, res) => {
  const { contactId, targetUserId } = req.body;

  if (!contactId || !targetUserId) {
    res.status(400);
    throw new Error("Please provide both contactId and targetUserId");
  }

  const shared = await Share.create({
    contact: contactId,
    sender: req.user.id,
    receiver: targetUserId,
  });

  res.status(201).json({
    message: "Contact shared successfully",
    shared,
  });
});

//@desc Receive contacts
//@route GET /api/share/shared-contacts
//@access private
const receiveContacts = asyncHandler(async (req, res) => {
  const shares = await Share.find({ receiver: req.user.id })
    .populate("contact", "name email phone")
    .populate("receiver", "username");
  res.status(200).json(shares);
});

//@desc contacts stats
//@route GET /api/share/stats
//@access private
const stats=asyncHandler(async(req,res)=>{
    const contactSend= await Share.countDocuments({sender:req.user.id})
    const contactReceive=await Share.countDocuments({receiver:req.user.id})
    res.status(200).json({
        "Number of contacts sent":contactSend,
        "Number of contacts received":contactReceive,})

})

//@desc Unshare contact
//@route DELETE /api/share/unshare:id
//@access private
const unshareContact = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const shareRecord = await Share.findById(id);

  if (!shareRecord) {
    res.status(404);
    throw new Error("Shared contact not found");
  }

  await shareRecord.deleteOne();

  res.status(200).json({ message: "Contact unshared successfully" });
});


module.exports = {
  shareContact,
  receiveContacts,
  unshareContact,
  stats,
};
