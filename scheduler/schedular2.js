const cron = require("node-cron");
const fs = require("fs");
const path = require("path");
const invoices = require("../data/invoices");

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
      path.join(__dirname, "./", "data", "invoices.json"),
      json.stringify(invoices),
      "utf-8",
    );
    fs.writeFileSync(
      path.join(__dirname, "./", "data", "archieve.json"),
      json.stringify(invoicesPaid),
      "utf-8",
    );
    console.log("CHECK This", invoicesPaid, invoices);
  } catch (err) {throw new Error("Something went wrong")}
};

cron.schedule(" * * * * * ", archieveInvoicesTask);
