import {defineType} from "sanity"

export default defineType({
  name: "localeString",
  title: "Localized String",
  type: "object",
  fields: [
    {name: "en", title: "English", type: "string"},
    {name: "es", title: "Spanish", type: "string"},
    {name: "hi", title: "Hindi", type: "string"},
    {name: "zh", title: "Chinese", type: "string"},
    {name: "ru", title: "Russian", type: "string"},
  ],
})