const cron = require("node-cron");
const fs = require("fs");
const path = require("path");
const invoices = require("../data/invoices.json");

const archieveInvoicesTask = () => {
  try {
    let invoicesPaid = invoices.filter((e) => e.status === "paid");
    if (invoicesPaid.length > 0) {
      invoicesPaid.forEach((item) => {
        invoices.splice(
          invoices.findIndex((e) => e.status === item.status),
          1,
        );
      });
    }
    fs.writeFileSync(
      path.join(__dirname, "../", "data", "invoices.json"),
      JSON.stringify(invoices),
      "utf-8",
    );
    fs.writeFileSync(
      path.join(__dirname, "../", "data", "archieve.json"),
      JSON.stringify(invoicesPaid),
      "utf-8",
    );
  } catch (err) {throw new Error(err)}
};

cron.schedule(" * * * * * ", archieveInvoicesTask);
