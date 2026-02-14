const XLSX = require("xlsx");
const Transaction = require("../models/Transaction");
const AuditLog = require("../models/AuditLog");

exports.uploadFile = async (req, res) => {
  try {
    const workbook = XLSX.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet);

    let matched = 0;
    let duplicate = 0;
    let unmatched = 0;

    const existing = await Transaction.find();
    const existingIds = existing.map(t => t.transactionId);

    for (let row of data) {
      if (existingIds.includes(row.transactionId)) {
        duplicate++;
        continue;
      }

      if (row.amount > 0) {
        matched++;
      } else {
        unmatched++;
      }

      await Transaction.create({
        transactionId: row.transactionId,
        amount: row.amount,
        status: row.amount > 0 ? "Matched" : "Unmatched",
        source: "upload"
      });
    }

    const total = matched + unmatched + duplicate;
    const accuracy = ((matched / total) * 100).toFixed(2);

    await AuditLog.create({
      action: "File Uploaded and Reconciled",
      user: req.body.user || "Unknown",
      role: req.body.role || "Unknown"
    });

    res.json({
      matched,
      unmatched,
      duplicate,
      accuracy
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Processing Failed" });
  }
};

exports.getAnalytics = async (req, res) => {
  const matched = await Transaction.countDocuments({ status: "Matched" });
  const unmatched = await Transaction.countDocuments({ status: "Unmatched" });

  res.json({
    matched,
    unmatched,
    duplicate: 0
  });
};
