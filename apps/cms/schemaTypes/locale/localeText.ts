import {defineType} from "sanity"

export default defineType({
  name: "localeText",
  title: "Localized Text",
  type: "object",
  fields: [
    {name: "en", title: "English", type: "text"},
    {name: "es", title: "Spanish", type: "text"},
    {name: "hi", title: "Hindi", type: "text"},
    {name: "zh", title: "Chinese", type: "text"},
    {name: "ru", title: "Russian", type: "text"},
  ],
})
