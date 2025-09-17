import {defineType} from "sanity"

export default defineType({
  name: "localeBlockContent",
  title: "Localized Block Content",
  type: "object",
  fields: [
    {name: "en", title: "English", type: "array", of: [{type: "block"}]},
    {name: "es", title: "Spanish", type: "array", of: [{type: "block"}]},
    {name: "hi", title: "Hindi", type: "array", of: [{type: "block"}]},
    {name: "zh", title: "Chinese", type: "array", of: [{type: "block"}]},
    {name: "ru", title: "Russian", type: "array", of: [{type: "block"}]},
  ],
})
