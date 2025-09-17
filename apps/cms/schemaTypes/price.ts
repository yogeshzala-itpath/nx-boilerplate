import { defineType, defineField } from "sanity";

export default defineType({
  name: "price",
  title: "Price",
  type: "object",
  fields: [
    defineField({ name: "usd", title: "USD", type: "number" }),
    defineField({ name: "aed", title: "AED", type: "number" }),
    defineField({ name: "eur", title: "EUR", type: "number" }),
    defineField({ name: "gbp", title: "GBP", type: "number" }),
    defineField({ name: "rub", title: "RUB", type: "number" }),
    defineField({ name: "cny", title: "CNY", type: "number" }),
    defineField({ name: "inr", title: "INR", type: "number" }),
  ],
});
